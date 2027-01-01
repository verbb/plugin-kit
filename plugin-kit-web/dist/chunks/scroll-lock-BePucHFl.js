//#region src/utils/modal-above.ts
/** The next node out from this one as it's displayed, through slots and shadow roots. */
var displayParent = (node) => {
	return node instanceof Element && node.assignedSlot || node.parentNode || (node instanceof ShadowRoot ? node.host : null);
};
var displayPath = (start) => {
	const path = [];
	for (let node = start; node; node = displayParent(node)) path.push(node);
	return path;
};
/** The topmost element in the page's top corner, which a modal's backdrop covers. */
var cornerElement = () => {
	let element = document.elementFromPoint(0, 0);
	while (element?.shadowRoot) {
		const inner = element.shadowRoot.elementFromPoint(0, 0);
		if (!inner || inner === element) break;
		element = inner;
	}
	return element;
};
/**
* Whether an event belongs to a modal `<dialog>` above `host`, such as Craft 6's element picker.
*
* Everything below the top modal is inert, so a modal that an event comes from is above `host`, unless `host` is in it.
*/
var isFromModalAbove = (event, host) => {
	const path = event.composedPath();
	const nodes = path[0] === document.body ? displayPath(cornerElement()) : path;
	const around = new Set(displayPath(host));
	const hostIndex = nodes.indexOf(host);
	return (hostIndex === -1 ? nodes : nodes.slice(0, hostIndex)).some((node) => {
		return node instanceof HTMLDialogElement && node.matches(":modal") && !around.has(node) && node.getRootNode() !== host.shadowRoot;
	});
};
//#endregion
//#region src/a11y/offset.ts
/**
* Element offset relative to a parent — adapted from  internal/offset.ts.
* Works around shadow-DOM offsetParent quirks in Chromium.
*/
function getOffset(element, parent) {
	return {
		top: Math.round(element.getBoundingClientRect().top - parent.getBoundingClientRect().top),
		left: Math.round(element.getBoundingClientRect().left - parent.getBoundingClientRect().left)
	};
}
//#endregion
//#region src/a11y/scroll-lock.ts
/**
* Document scroll lock for overlays (dialog, etc.).
*
* Ref-counted so nested overlays unlock only when all close.
*
* Aligns with Craft / Garnish.Modal where it matters:
* - Modal + shade are `position: fixed` (hosts, not the document).
* - Document lock is `body { overflow: hidden }` (Craft’s `.no-scroll`) — **not**
*   `body { position: fixed }`, and **not** `overflow: hidden` on `html`.
*   Body-only overflow keeps Craft’s sticky `#global-sidebar` stuck at the current
*   scrollY; html overflow / body fixed both make sticky “let go” and the nav jumps.
*
* Craft’s class alone still lets the page scroll under the shade (wheel / scrollBy).
* We add wheel / touch / page-key `preventDefault` outside locking overlay hosts so
* user scrolling actually stops — without a `scroll` listener that rubber-bands the
* position back (that felt gross).
*
* Also avoid: permanent/lock-time `scrollbar-gutter`, and `padding-right` compensation
* (Craft fixed tip bars ignore body padding and jump).
*/
var locks = /* @__PURE__ */ new Set();
/** Locks that keep the page still, but let a Craft modal outside their overlay scroll. */
var yieldedLocks = /* @__PURE__ */ new Set();
/** Undo for the currently applied lock (only while locks.size > 0). */
var restoreLock = null;
var SCROLL_KEYS = /* @__PURE__ */ new Set([
	" ",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"PageUp",
	"PageDown",
	"Home",
	"End"
]);
function allowsScrolling(event) {
	if ([...locks].every((lock) => yieldedLocks.has(lock))) return true;
	for (const node of event.composedPath()) if (node instanceof HTMLElement && locks.has(node)) return true;
	return [...locks].every((lock) => isFromModalAbove(event, lock));
}
function isEditableTarget(target) {
	if (!(target instanceof HTMLElement)) return false;
	if (target.isContentEditable) return true;
	const tag = target.tagName;
	return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}
/**
* Craft-like body overflow + gesture block (no scroll-position pin).
* Returns a restore function.
*/
function applyScrollLock() {
	const body = document.body;
	const prevOverflow = body.style.overflow;
	body.style.setProperty("overflow", "hidden", "important");
	const onWheel = (event) => {
		if (allowsScrolling(event)) return;
		event.preventDefault();
	};
	const onTouchMove = (event) => {
		if (allowsScrolling(event)) return;
		event.preventDefault();
	};
	const onKeyDown = (event) => {
		if (!SCROLL_KEYS.has(event.key)) return;
		if (allowsScrolling(event) || isEditableTarget(event.target)) return;
		event.preventDefault();
	};
	window.addEventListener("wheel", onWheel, {
		passive: false,
		capture: true
	});
	window.addEventListener("touchmove", onTouchMove, {
		passive: false,
		capture: true
	});
	window.addEventListener("keydown", onKeyDown, { capture: true });
	return () => {
		window.removeEventListener("wheel", onWheel, { capture: true });
		window.removeEventListener("touchmove", onTouchMove, { capture: true });
		window.removeEventListener("keydown", onKeyDown, { capture: true });
		body.style.removeProperty("overflow");
		if (prevOverflow) body.style.overflow = prevOverflow;
	};
}
function lockBodyScrolling(lockingEl) {
	yieldedLocks.delete(lockingEl);
	if (locks.has(lockingEl)) return;
	locks.add(lockingEl);
	if (locks.size === 1) {
		document.documentElement.classList.add("pk-scroll-lock");
		document.documentElement.style.setProperty("--pk-scroll-lock-size", "0px");
		restoreLock = applyScrollLock();
	}
}
/** Let a Craft modal above this overlay scroll. The page stays locked, and `lockBodyScrolling()` ends it. */
function yieldBodyScrolling(lockingEl) {
	if (locks.has(lockingEl)) yieldedLocks.add(lockingEl);
}
function unlockBodyScrolling(lockingEl) {
	locks.delete(lockingEl);
	yieldedLocks.delete(lockingEl);
	if (locks.size === 0) {
		restoreLock?.();
		restoreLock = null;
		document.documentElement.classList.remove("pk-scroll-lock");
		document.documentElement.style.removeProperty("--pk-scroll-lock-size");
		document.documentElement.style.removeProperty("--pk-scroll-lock-gutter");
	}
}
/** Dev/diagnostic — how many overlay hosts currently hold the scroll lock. */
function getScrollLockDepth() {
	return locks.size;
}
/** Emergency clear when lock ref-count and html class drift out of sync. */
function forceClearScrollLock() {
	locks.clear();
	yieldedLocks.clear();
	restoreLock?.();
	restoreLock = null;
	document.documentElement.classList.remove("pk-scroll-lock");
	document.documentElement.style.removeProperty("--pk-scroll-lock-size");
	document.documentElement.style.removeProperty("--pk-scroll-lock-gutter");
}
/** Scroll an element into view of its scroll container if needed. */
function scrollIntoView(element, container, direction = "vertical", behavior = "smooth") {
	const offset = getOffset(element, container);
	const offsetTop = offset.top + container.scrollTop;
	const offsetLeft = offset.left + container.scrollLeft;
	const minX = container.scrollLeft;
	const maxX = container.scrollLeft + container.offsetWidth;
	const minY = container.scrollTop;
	const maxY = container.scrollTop + container.offsetHeight;
	if (direction === "horizontal" || direction === "both") {
		if (offsetLeft < minX) container.scrollTo({
			left: offsetLeft,
			behavior
		});
		else if (offsetLeft + element.clientWidth > maxX) container.scrollTo({
			left: offsetLeft - container.offsetWidth + element.clientWidth,
			behavior
		});
	}
	if (direction === "vertical" || direction === "both") {
		if (offsetTop < minY) container.scrollTo({
			top: offsetTop,
			behavior
		});
		else if (offsetTop + element.clientHeight > maxY) container.scrollTo({
			top: offsetTop - container.offsetHeight + element.clientHeight,
			behavior
		});
	}
}
//#endregion
export { unlockBodyScrolling as a, isFromModalAbove as c, scrollIntoView as i, getScrollLockDepth as n, yieldBodyScrolling as o, lockBodyScrolling as r, getOffset as s, forceClearScrollLock as t };

//# sourceMappingURL=scroll-lock-BePucHFl.js.map