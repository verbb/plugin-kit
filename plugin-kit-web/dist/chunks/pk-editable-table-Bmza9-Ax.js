import { n as renderIconHtml } from "./render-DQZp_Rak.js";
import { i as customElement, t as __decorate } from "./decorate-7k4YEGMk.js";
import { r as state, t as property } from "./decorators-BkErmuYK.js";
import "./pk-button-D_M3YLnt.js";
import { t as PkFormAssociatedElement } from "./pk-form-associated-element-CpWexmkG.js";
import { t as RequiredValidator } from "./required-validator-I58oJGZ3.js";
import "./pk-input-B2-H_hbl.js";
import "./pk-checkbox-vnEMgnO-.js";
import "./pk-select-BjxAYA-n.js";
import "./pk-option-Ccp61sDO.js";
import "./pk-dropdown-item-kyKdizfl.js";
import "./pk-dropdown-menu-48TETBsl.js";
import "./pk-combobox-po-tKATx.js";
import "./pk-textarea-BLTJMm2o.js";
import "./pk-lightswitch-B3LJAwQq.js";
import "./pk-color-input-Ds8LdVil.js";
import "./pk-date-picker-k1fod9n1.js";
import "./pk-time-picker-BlCgSht8.js";
import { css, html, nothing } from "lit";
import { arrowDown, arrowUp, ellipsis, gear, getIcon, gripMove, plus, xmark } from "@verbb/plugin-kit-icons";
import { repeat } from "lit/directives/repeat.js";
import { classMap } from "lit/directives/class-map.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";
//#region src/components/editable-table/editable-table-dnd.ts
/**
* Table-native pointer drag for `<pk-editable-table>` rows.
*
* The live source `<tr>` becomes the floating overlay (same custom-element
* instances — no clone reflow / “shift”). A hidden placeholder clone stays in
* the tbody as the gap. Overlay motion is vertical-axis + tbody constrained.
* Gap steps when the probe enters ~30% of a neighbor (direction-aware).
* Drop commits by reading `data-row-id` order around the gap — not index arithmetic.
*/
var EditableTableDndController = class EditableTableDndController {
	static {
		this.SWAP_INSET = .3;
	}
	constructor(callbacks) {
		this.callbacks = callbacks;
		this.rows = [];
		this.disabled = false;
		this.handleCleanups = [];
		this.dragSession = null;
	}
	get isActive() {
		return this.handleCleanups.length > 0;
	}
	/** Lit must not reconcile tbody while pointer drag owns row order. */
	get isSessionActive() {
		return this.dragSession !== null;
	}
	sync(rows, disabled) {
		if (this.dragSession) return;
		this.destroyHandles();
		this.rows = rows;
		this.disabled = disabled;
		for (const row of rows) {
			if (!row.handle) continue;
			const onPointerDown = (event) => {
				this.handlePointerDown(event, row);
			};
			row.handle.addEventListener("pointerdown", onPointerDown);
			this.handleCleanups.push(() => {
				row.handle?.removeEventListener("pointerdown", onPointerDown);
			});
		}
	}
	destroy() {
		this.cancelDrag();
		this.destroyHandles();
		this.rows = [];
	}
	handlePointerDown(event, row) {
		if (this.disabled || this.dragSession || event.button !== 0 || !event.isPrimary) return;
		const fromIndex = this.rows.findIndex((candidate) => candidate.id === row.id);
		const tbody = row.element.parentElement;
		const table = row.element.closest("table");
		if (fromIndex < 0 || !(tbody instanceof HTMLTableSectionElement) || !(table instanceof HTMLTableElement)) return;
		event.preventDefault();
		const cellWidths = [...row.element.cells].map((cell) => cell.getBoundingClientRect().width);
		const unfreezeColumns = this.freezeTableColumns(table, cellWidths);
		const sourceRect = row.element.getBoundingClientRect();
		const tbodyRect = tbody.getBoundingClientRect();
		const pointerOffset = {
			x: event.clientX - sourceRect.left,
			y: event.clientY - sourceRect.top
		};
		const placeholder = this.createPlaceholder(row.element, cellWidths, sourceRect.height);
		row.element.insertAdjacentElement("afterend", placeholder);
		const fixedOrigin = this.liftRow(row.element, sourceRect, cellWidths);
		const session = {
			row,
			table,
			tbody,
			placeholder,
			pointerId: event.pointerId,
			pointerOffset,
			startLeft: sourceRect.left,
			rowHeight: sourceRect.height,
			tbodyTop: tbodyRect.top,
			tbodyBottom: tbodyRect.bottom,
			fixedOrigin,
			unfreezeColumns,
			cleanup: [],
			committed: false
		};
		const doc = row.element.ownerDocument;
		let pointerY = event.clientY;
		const followScroll = () => {
			if (session.tbody.getBoundingClientRect().top !== session.tbodyTop) this.followPointer(session, pointerY);
		};
		const onFrame = () => {
			followScroll();
			frame = requestAnimationFrame(onFrame);
		};
		let frame = requestAnimationFrame(onFrame);
		const onPointerMove = (moveEvent) => {
			if (moveEvent.pointerId !== session.pointerId || session.committed) return;
			moveEvent.preventDefault();
			pointerY = moveEvent.clientY;
			this.followPointer(session, pointerY);
		};
		const onPointerUp = (upEvent) => {
			if (upEvent.pointerId !== session.pointerId || session.committed) return;
			upEvent.preventDefault();
			followScroll();
			this.commitDrag(session);
		};
		const onPointerCancel = (cancelEvent) => {
			if (cancelEvent.pointerId !== session.pointerId || session.committed) return;
			this.cancelDrag();
		};
		doc.addEventListener("pointermove", onPointerMove, { passive: false });
		doc.addEventListener("pointerup", onPointerUp, { passive: false });
		doc.addEventListener("pointercancel", onPointerCancel);
		session.cleanup.push(() => {
			cancelAnimationFrame(frame);
		}, () => {
			doc.removeEventListener("pointermove", onPointerMove);
		}, () => {
			doc.removeEventListener("pointerup", onPointerUp);
		}, () => {
			doc.removeEventListener("pointercancel", onPointerCancel);
		});
		this.dragSession = session;
		this.updateOverlay(session, event.clientY);
	}
	/** Keep the lifted row and the gap at the pointer, wherever the rows are now. */
	followPointer(session, clientY) {
		const { top, bottom } = session.tbody.getBoundingClientRect();
		if (bottom <= top) return;
		session.tbodyTop = top;
		session.tbodyBottom = bottom;
		this.updateOverlay(session, clientY);
		this.updateGap(session, clientY - session.pointerOffset.y + session.rowHeight / 2);
	}
	/** Vertical-axis + tbody-container constraints on the live floated row. */
	updateOverlay(session, clientY) {
		const rawTop = clientY - session.pointerOffset.y;
		const minTop = session.tbodyTop;
		const maxTop = Math.max(minTop, session.tbodyBottom - session.rowHeight);
		const top = Math.min(maxTop, Math.max(minTop, rawTop));
		const row = session.row.element;
		row.style.top = `${top - session.fixedOrigin.y}px`;
		row.style.left = `${session.startLeft - session.fixedOrigin.x}px`;
	}
	/**
	* Project the gap from the probe against the full row list.
	* Threshold is direction-aware so drag-up and drag-down feel the same.
	*/
	updateGap(session, probeY) {
		const placeholder = session.placeholder;
		const source = session.row.element;
		const rows = [...session.tbody.querySelectorAll("tr[data-row-id]")].filter((row) => row !== source && !row.hasAttribute("data-pk-dnd-placeholder"));
		const placeholderRect = placeholder.getBoundingClientRect();
		const movingUp = probeY < placeholderRect.top + placeholderRect.height / 2;
		const inset = EditableTableDndController.SWAP_INSET;
		let before = null;
		for (const row of rows) {
			const rect = row.getBoundingClientRect();
			if (rect.height <= 0) continue;
			if (probeY < (movingUp ? rect.top + rect.height * (1 - inset) : rect.top + rect.height * inset)) {
				before = row;
				break;
			}
		}
		if (before) {
			if (placeholder.nextElementSibling !== before) session.tbody.insertBefore(placeholder, before);
			return;
		}
		if (session.tbody.lastElementChild !== placeholder) session.tbody.append(placeholder);
	}
	commitDrag(session) {
		if (session.committed || this.dragSession !== session) return;
		session.committed = true;
		const source = session.row.element;
		const orderedIds = [...session.tbody.querySelectorAll("tr[data-row-id], tr[data-pk-dnd-placeholder]")].filter((row) => row !== source).map((row) => row === session.placeholder ? session.row.id : row.dataset.rowId ?? "").filter((id) => id !== "");
		this.cleanupDrag(session);
		this.dragSession = null;
		this.callbacks.onReorderTo(orderedIds);
	}
	cancelDrag() {
		const session = this.dragSession;
		if (!session || session.committed) return;
		session.committed = true;
		this.cleanupDrag(session);
		this.dragSession = null;
	}
	cleanupDrag(session) {
		for (const cleanup of session.cleanup) cleanup();
		const row = session.row.element;
		session.placeholder.remove();
		this.unliftRow(row);
		session.unfreezeColumns();
	}
	freezeTableColumns(table, widths) {
		table.querySelector(":scope > colgroup[data-pk-dnd-cols]")?.remove();
		const colgroup = table.ownerDocument.createElement("colgroup");
		colgroup.setAttribute("data-pk-dnd-cols", "true");
		for (const width of widths) {
			const col = table.ownerDocument.createElement("col");
			col.style.width = `${width}px`;
			colgroup.append(col);
		}
		const previousLayout = table.style.tableLayout;
		table.prepend(colgroup);
		table.style.tableLayout = "fixed";
		return () => {
			colgroup.remove();
			table.style.tableLayout = previousLayout;
		};
	}
	createPlaceholder(row, cellWidths, height) {
		const placeholder = row.cloneNode(true);
		placeholder.setAttribute("data-pk-dnd-placeholder", "true");
		placeholder.setAttribute("aria-hidden", "true");
		placeholder.removeAttribute("data-row-id");
		placeholder.style.visibility = "hidden";
		placeholder.style.pointerEvents = "none";
		placeholder.style.height = `${height}px`;
		[...placeholder.cells].forEach((cell, index) => {
			const width = cellWidths[index];
			if (typeof width === "number") {
				cell.style.width = `${width}px`;
				cell.style.minWidth = `${width}px`;
				cell.style.maxWidth = `${width}px`;
				cell.style.boxSizing = "border-box";
			}
			cell.replaceChildren();
		});
		return placeholder;
	}
	/**
	* Promote the live row to a fixed overlay. Same pattern dnd-kit Feedback uses
	* for `<tr>`: pin cell widths, then position:fixed (raw TR rects go 0×0 otherwise).
	*
	* Returns the fixed-positioning origin in viewport coords. `position: fixed`
	* is viewport-based only when no ancestor is a containing block; a transformed
	* ancestor (pk-dialog panel animation, filters, contain) re-bases it, which
	* silently threw the overlay outside the dialog and made the row "disappear".
	*/
	liftRow(row, rect, cellWidths) {
		row.classList.add("is-dragging");
		[...row.cells].forEach((cell, index) => {
			const width = cellWidths[index];
			if (typeof width === "number") {
				cell.style.width = `${width}px`;
				cell.style.minWidth = `${width}px`;
				cell.style.maxWidth = `${width}px`;
				cell.style.boxSizing = "border-box";
			}
		});
		row.style.position = "fixed";
		row.style.top = "0px";
		row.style.left = "0px";
		row.style.width = `${rect.width}px`;
		row.style.height = `${rect.height}px`;
		row.style.margin = "0";
		row.style.zIndex = "2147483647";
		row.style.pointerEvents = "none";
		row.style.boxShadow = "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)";
		row.style.background = "var(--pk-color-white, #fff)";
		row.style.opacity = "0.96";
		const probe = row.getBoundingClientRect();
		const fixedOrigin = {
			x: probe.left,
			y: probe.top
		};
		row.style.top = `${rect.top - fixedOrigin.y}px`;
		row.style.left = `${rect.left - fixedOrigin.x}px`;
		return fixedOrigin;
	}
	unliftRow(row) {
		row.classList.remove("is-dragging");
		row.style.position = "";
		row.style.top = "";
		row.style.left = "";
		row.style.width = "";
		row.style.height = "";
		row.style.margin = "";
		row.style.zIndex = "";
		row.style.pointerEvents = "";
		row.style.boxShadow = "";
		row.style.background = "";
		row.style.opacity = "";
		for (const cell of row.cells) {
			cell.style.width = "";
			cell.style.minWidth = "";
			cell.style.maxWidth = "";
			cell.style.boxSizing = "";
		}
	}
	destroyHandles() {
		for (const cleanup of this.handleCleanups) cleanup();
		this.handleCleanups = [];
	}
};
//#endregion
//#region src/components/editable-table/pk-editable-table.styles.ts
var pkEditableTableStyles = css`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            /* Craft CP body text (~gray-700), not gray-900. */
            color: var(--pk-color-gray-700);
            /* Shell matches v1 Table: border-gray-200 + rounded-md (token md = 4px). */
            --pk-et-border: 1px solid var(--pk-color-gray-200, #e5e7eb);
            --pk-et-radius: var(--pk-radius-md, 4px);
            --pk-et-gridline: var(--pk-color-gray-100, #f3f4f6);
            /* Static row height — matches v1 TableCell h-[34px] (border-box). */
            --pk-et-cell-height: 34px;
            --pk-et-action-size: 24px;
            --pk-et-action-icon: 12px;
            /* Grip reads smaller than ellipsis/x at the same token — nudge up slightly. */
            --pk-et-action-grip-icon: 14px;
        }

        /* v1 Table: shell scrolls horizontally; Add row sits outside so it stays full-width. */
        .et-scroll {
            width: 100%;
            max-width: 100%;
            overflow-x: auto;
            overflow-y: hidden;
            border: var(--pk-et-border);
            border-radius: var(--pk-et-radius) var(--pk-et-radius) 0 0;
            background: var(--pk-color-white, #fff);
        }

        .et {
            /* v1 Table uses w-full: fill the shell, squish toward column width hints /
             * content minima, then overflow-x on .et-scroll takes over. */
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            background: var(--pk-color-white, #fff);
        }

        thead {
            background: var(--pk-color-gray-50, #f8fafc);
        }

        thead th {
            padding: 0.375rem 0.5rem;
            text-align: left;
            font-size: 12px;
            font-weight: 500;
            color: var(--pk-color-gray-700, #374151);
            background: var(--pk-color-gray-50, #f8fafc);
            /* v1 TableHead has no cell borders — body cells own the gridlines. */
            border: 0;
            white-space: nowrap;
        }

        tbody td + td {
            border-inline-start: 1px solid var(--pk-et-gridline);
        }

        thead th.thin,
        tbody td.thin {
            width: 0.01%;
            white-space: nowrap;
        }

        thead th.actions,
        tbody td.actions {
            width: 0.01%;
            white-space: nowrap;
        }

        tbody td.actions {
            padding-inline: 0.25rem;
            /* v1 TableRow actions cell — soft cool wash so controls read as chrome, not data. */
            background: #fbfcfe;
        }

        .required {
            margin-left: 0.125rem;
            color: var(--pk-color-rose-600, #e11d48);
        }

        tbody td {
            box-sizing: border-box;
            padding: 0;
            height: var(--pk-et-cell-height);
            background: var(--pk-color-white, #fff);
            /* v1 TableCell: border-t gray-100 — also separates header once th borders are gone. */
            border-top: 1px solid var(--pk-et-gridline);
            vertical-align: middle;
            /* Match v1 TableCell whitespace-nowrap — drives intrinsic mins before scroll. */
            white-space: nowrap;
            /* Let auto table layout compress past control preferred sizes. */
            min-width: 0;
        }

        tbody tr.is-dragging {
            opacity: 0.4;
        }

        /* Semantic row tones from modifyRow — host Tailwind cannot style shadow <tr>. */
        tbody tr[data-tone='warning'] > td {
            background: color-mix(in srgb, var(--pk-color-amber-50, #fffbeb) 80%, transparent);
        }

        tbody tr[data-tone='muted'] > td {
            background: color-mix(in srgb, var(--pk-color-slate-100, #f1f5f9) 90%, transparent);
        }

        .cell-pk-control {
            display: block;
            width: 100%;
            min-width: 0;
            height: var(--pk-et-cell-height);
            min-height: var(--pk-et-cell-height);
            --pk-input-border-radius: 0;
            --pk-select-border-radius: 0;
            --pk-date-picker-border-radius: 0;
            --pk-input-bg: var(--pk-color-white, #fff);
            --pk-combobox-fill: var(--pk-color-white, #fff);
            --pk-input-height: var(--pk-et-cell-height);
        }

        pk-input.cell-pk-control::part(base) {
            padding-inline: 0.5rem;
            background: var(--pk-color-white, #fff);
        }

        /* v1 EditableTable Input is text-sm (14px); size=xs would be 11px. */
        pk-input.cell-pk-control:not([mono])::part(input) {
            font-size: var(--pk-font-size-base, 14px);
        }

        /* v1 handle/value: font-mono text-[0.9em] — do not let the 14px cell
         * override wipe pk-input[mono]'s optical scale. */
        pk-input.cell-pk-control[mono]::part(input) {
            font-size: calc(var(--pk-font-size-base, 14px) * 0.9);
            line-height: var(--pk-line-height-mono, 1.5);
        }

        /* Select/combobox sit inset horizontally only (v1 TableCell px-2).
         * No block padding — vertical inset comes from the size=xs chip itself. */
        tbody td:has(> pk-select.cell-pk-control),
        tbody td:has(> pk-combobox.cell-pk-control) {
            padding: 0 0.5rem;
        }

        pk-select.cell-pk-control,
        pk-combobox.cell-pk-control {
            display: block;
            width: 100%;
            max-width: 100%;
            min-width: 0;
            /* Override shared .cell-pk-control height so the chip centers in the row. */
            height: auto;
            min-height: 0;
            /* Don't inherit the 34px cell --pk-input-height into the trigger. */
            --pk-input-height: auto;
            --pk-select-item-min-height: 0;
        }

        pk-input.cell-pk-control {
            /* Text-like cells fill the td. Inner input text keeps padding via ::part(base);
             * invalid chrome should hit the gridlines, not sit inside an inset chip. */
            height: var(--pk-et-cell-height);
            min-height: var(--pk-et-cell-height);
        }

        /* Date/time fill the cell flush — no trigger chrome (v1 border-none + h/w-full).
         * display:block so the inline-block host doesn't baseline-shift off center. */
        pk-date-picker.cell-pk-control,
        pk-time-picker.cell-pk-control {
            display: block;
            width: 100%;
            min-width: 0;
            height: var(--pk-et-cell-height);
            --pk-date-picker-height: var(--pk-et-cell-height);
            --pk-date-picker-min-width: 0;
            --pk-select-item-min-height: var(--pk-et-cell-height);
            --pk-select-trigger-border-width: 0;
        }

        /* The base trigger sizes to 100% of the host, but the shared form-control
         * wrappers default to auto height, collapsing that chain and top-aligning
         * the date. Stretch the wrappers so 100% resolves and align-items centers. */
        pk-date-picker.cell-pk-control::part(form-control),
        pk-date-picker.cell-pk-control::part(form-control-input) {
            height: 100%;
        }

        pk-date-picker.cell-pk-control::part(base) {
            width: 100%;
            min-width: 0;
            height: 100%;
            min-height: 100%;
            border: 0;
            border-radius: 0;
            background: transparent;
        }

        pk-date-picker.cell-pk-control::part(base):focus-visible {
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200, #e5e7eb);
        }

        pk-time-picker.cell-pk-control::part(control) {
            width: 100%;
            min-width: 0;
            height: 100% !important;
            min-height: 100% !important;
            border: 0 !important;
            border-radius: 0 !important;
            background: transparent !important;
            background-color: transparent !important;
        }

        pk-time-picker.cell-pk-control::part(control):focus-visible {
            box-shadow: inset 0 0 0 1px var(--pk-color-gray-200, #e5e7eb);
        }

        td.has-error .cell-pk-control {
            --pk-input-border-color: var(--pk-color-error, #d81f23);
        }

        /* Flush/borderless date/time only — select/combobox/color paint their own
         * invalid chrome via ?invalid, so a host ring would double up. */
        td.has-error pk-date-picker.cell-pk-control,
        td.has-error pk-time-picker.cell-pk-control {
            box-shadow: inset 0 0 0 1px var(--pk-color-error, #d81f23);
        }

        .cell-static {
            padding: 0.5rem;
            font-size: var(--pk-font-size-base, 14px);
            line-height: 1.4;
            color: inherit;
        }

        /* Custom / slotted cells — fill the td; light-DOM content keeps host styles. */
        .cell-slot {
            display: block;
            width: 100%;
            min-width: 0;
            min-height: var(--pk-et-cell-height);
            height: 100%;
        }

        .cell-slot ::slotted(*) {
            display: block;
            width: 100%;
            min-width: 0;
            min-height: var(--pk-et-cell-height);
            box-sizing: border-box;
        }

        .cell-heading {
            font-weight: 600;
            color: var(--pk-color-gray-800, #1f2937);
        }

        .cell-mono {
            font-family: var(--pk-font-family-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
            font-size: var(--pk-font-size-mono, 0.9em);
            line-height: var(--pk-line-height-mono, 1.5);
        }

        .cell-check {
            display: flex;
            align-items: center;
            justify-content: center;
            height: var(--pk-et-cell-height);
            min-width: 2.125rem;
        }

        .cell-check--switch {
            min-width: 3rem;
        }

        pk-checkbox,
        pk-radio,
        pk-lightswitch {
            display: inline-flex;
            align-items: center;
            justify-content: center;
        }

        .row-actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            /* v1 packs 24px action buttons flush — no gap between hitboxes. */
            gap: 0;
        }

        .row-actions pk-dropdown-menu {
            display: inline-flex;
        }

        /* Action row buttons: fixed 24px hitbox (v1), variant=none, icon-only color hover. */
        .row-actions pk-button.action-btn {
            --pk-btn-height: var(--pk-et-action-size);
            --pk-btn-icon-size: var(--pk-et-action-icon);
            --pk-btn-padding-inline: 0;
            color: var(--pk-color-gray-500, #6b7280);
            width: var(--pk-et-action-size);
            flex: 0 0 var(--pk-et-action-size);
        }

        .row-actions pk-button.action-btn::part(base) {
            width: var(--pk-et-action-size);
            height: var(--pk-et-action-size);
            min-height: var(--pk-et-action-size);
            padding: 0;
            background: transparent;
        }

        .row-actions pk-button.action-btn::part(base):hover:not(:disabled) {
            /* No hover fill — only the glyph color shifts (v1 hover:bg-transparent). */
            background: transparent;
            color: var(--pk-color-sky-600, #0284c7);
        }

        .row-actions pk-button.action-btn.action-delete::part(base):hover:not(:disabled) {
            background: transparent;
            color: var(--pk-color-rose-500, #f43f5e);
        }

        .row-actions pk-button.action-btn:disabled {
            opacity: 0.4;
            cursor: not-allowed;
        }

        /* Light-DOM handle wrapper (v1) — pointer drag binds here so shadow clicks don't interfere.
           pk-button :host { cursor: pointer } wins over inherited span cursor — set it on the host. */
        .row-actions .action-handle {
            display: inline-flex;
            cursor: move;
        }

        .row-actions .action-handle pk-button.action-btn {
            cursor: move;
            --pk-btn-icon-size: var(--pk-et-action-grip-icon);
        }

        .row-actions .action-handle:has(pk-button:disabled),
        .row-actions .action-handle pk-button.action-btn[disabled] {
            cursor: default;
        }

        /* Before deferred drag binding — grip visible but inactive (v1 faded controls). */
        .row-actions .action-handle.is-pending {
            opacity: 0.45;
        }

        /* Live row is floated as the overlay; placeholder clone holds the gap. */
        tr.is-dragging {
            display: table-row;
        }

        tr[data-pk-dnd-placeholder] {
            visibility: hidden;
            pointer-events: none;
        }

        /* Attach dashed add-row under the table shell (v1 Button variant=dashed). */
        pk-button.add-row {
            display: block;
            width: 100%;
            margin-top: -1px;
            --pk-btn-radius: 0;
        }

        pk-button.add-row::part(base) {
            width: 100%;
            border-top: 0;
            border-radius: 0 0 var(--pk-et-radius) var(--pk-et-radius);
        }

        :host([disabled]) pk-button.add-row {
            opacity: 0.5;
            pointer-events: none;
        }

        .empty {
            padding: 0.75rem 0.625rem;
            color: var(--pk-color-gray-500, #6b7280);
            font-size: 13px;
        }
    }
`;
//#endregion
//#region src/components/editable-table/editable-table-model.ts
/** Column types whose value is readable text that can name its row. */
var ROW_NAMING_TYPES = /* @__PURE__ */ new Set([
	"text",
	"textarea",
	"email",
	"url",
	"heading",
	"label",
	"handle",
	"value"
]);
/**
* A short name for a row, so each row's controls can be told apart by assistive technology ("Delete Phone" rather
* than "Delete row" on every row). The row modifier's title wins, then the first text-like cell with a value, then
* the row's position.
*/
function getRowAccessibleName(row, columns, rowIndex, title) {
	const explicit = title?.trim();
	if (explicit) return explicit;
	for (const column of columns) {
		if (!ROW_NAMING_TYPES.has(column.type ?? "text")) continue;
		const value = row[column.name];
		const text = typeof value === "string" || typeof value === "number" ? String(value).trim() : "";
		if (text) return text.length > 60 ? `${text.slice(0, 59)}…` : text;
	}
	return `Row ${rowIndex + 1}`;
}
var GENERATED_CELL_MODE = {
	EMPTY: "empty",
	AUTO: "auto",
	MANUAL: "manual",
	SEEDED: "seeded"
};
var isGeneratedColumn = (column) => {
	return (column.type === "handle" || column.type === "value") && Boolean(column.name) && Boolean(column.source);
};
var isThinColumn = (column) => {
	return Boolean(column.thin || column.type === "checkbox" || column.type === "lightswitch" || column.type === "radio");
};
var isEmptyCellValue = (value) => {
	return value === void 0 || value === null || value === "";
};
var getGeneratedCellKey = (rowId, columnName) => {
	return `${rowId}:${columnName}`;
};
var normalizeOptions = (options) => {
	if (!Array.isArray(options)) return [];
	return options.map((option) => {
		if (typeof option === "string") return {
			label: option,
			value: option
		};
		return {
			label: String(option.label ?? option.value ?? ""),
			value: String(option.value ?? "")
		};
	});
};
var defaultValueForColumn = (column) => {
	if (column.type === "checkbox" || column.type === "lightswitch" || column.type === "radio") return false;
	return "";
};
/**
* Craft-free handle slug for derived `handle` columns.
* Mirrors the camelCase path of `@verbb/plugin-kit-core` `generateHandle` without `window.Craft`.
*/
var generateHandle = (sourceValue) => {
	const words = sourceValue.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['"'""[\](){}:]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
	if (words.length === 0) return "";
	return words.map((word, index) => index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)).join("");
};
var rowIdCounter = 0;
var nextRowId = () => {
	rowIdCounter += 1;
	return `etr_${Date.now().toString(36)}_${rowIdCounter}`;
};
/** Named slot for a `type: 'custom'` cell — light-DOM projection into the `<td>`. */
var getCustomCellSlotName = (rowId, columnName) => {
	return `cell:${rowId}:${columnName}`;
};
var BUILTIN_COLUMN_TYPES = /* @__PURE__ */ new Set([
	"text",
	"textarea",
	"number",
	"email",
	"url",
	"select",
	"combobox",
	"checkbox",
	"radio",
	"lightswitch",
	"color",
	"date",
	"time",
	"heading",
	"label",
	"handle",
	"value",
	"custom"
]);
var isCustomColumn = (column) => {
	const type = column.type;
	if (type === "custom") return true;
	return typeof type === "string" && !BUILTIN_COLUMN_TYPES.has(type);
};
/**
* Column types that receive TSV paste *writes* (Craft `importData` fills textual
* cells; checkbox/radio/lightswitch and static/custom cells are skipped).
*/
var PASTE_IMPORT_SKIP_TYPES = /* @__PURE__ */ new Set([
	"checkbox",
	"radio",
	"lightswitch",
	"heading",
	"label"
]);
/**
* Types that intercept multi-cell paste (Craft attaches `handlePaste` to textual
* inputs except multiline — native paste stays on `textarea`).
*/
var PASTE_INTERCEPT_TYPES = /* @__PURE__ */ new Set([
	"text",
	"number",
	"email",
	"url",
	"handle",
	"value",
	"color",
	"date",
	"time"
]);
/** Whether a multi-cell paste gesturing from this cell should run `importData`. */
var columnInterceptsPaste = (column) => {
	if (isCustomColumn(column)) return false;
	return PASTE_INTERCEPT_TYPES.has(column.type ?? "text");
};
/** Whether `importData` should write a clipboard cell into this column. */
var columnAcceptsPasteImport = (column) => {
	if (isCustomColumn(column)) return false;
	return !PASTE_IMPORT_SKIP_TYPES.has(column.type ?? "text");
};
/**
* Craft `Craft.trim(text, ' \\n\\r')` — strip spaces/newlines from both ends so a
* trailing spreadsheet newline does not create an empty extra row.
*/
var trimClipboardText = (text) => {
	return String(text ?? "").replace(/^[\n\r ]+|[\n\r ]+$/g, "");
};
/** True when clipboard looks like a multi-cell / multi-row TSV paste. */
var isMultiCellClipboard = (text) => {
	return /[\t\r\n]/.test(text);
};
/**
* Parse spreadsheet clipboard text into a grid (rows → cells).
* Excel / Sheets copy as tab-separated values with newline-separated rows.
*/
var parseTsvClipboard = (text) => {
	const trimmed = trimClipboardText(text);
	if (!trimmed) return [];
	return trimmed.split(/\r?\n|\r/).map((line) => line.split("	"));
};
//#endregion
//#region src/components/editable-table/pk-editable-table.ts
/** Craft CP reorder diamond (`grip-move`). */
var START_GRIP_MOVE_ICON = renderIconHtml(gripMove).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_ELLIPSIS_ICON = renderIconHtml(ellipsis).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_ARROW_UP_ICON = renderIconHtml(arrowUp).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_ARROW_DOWN_ICON = renderIconHtml(arrowDown).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_XMARK_ICON = renderIconHtml(xmark).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_PLUS_ICON = renderIconHtml(plus).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var START_GEAR_ICON = renderIconHtml(gear).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
var startIconHtml = (iconName) => {
	if (!iconName) return "";
	if (iconName === "gear") return START_GEAR_ICON;
	const icon = getIcon(iconName);
	if (!icon) return "";
	return renderIconHtml(icon).replace("<svg", "<svg slot=\"start\" aria-hidden=\"true\"");
};
/** Anything in a cell that takes focus when it's pressed, including Plugin Kit controls. */
var FOCUSABLE_SELECTOR = "a[href], button, iframe, input, select, summary, textarea, [data-pk], [tabindex]";
/** What takes focus when nothing in it can. */
var CELL_SELECTOR = "td, th";
/** Focusing a component selects its text in Chrome, and leaves the caret at the start in Firefox. */
var moveCaretToEnd = (field) => {
	const input = field.shadowRoot?.activeElement;
	if ((input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) && input.selectionStart !== null) input.setSelectionRange(input.value.length, input.value.length);
};
var PkEditableTable = class PkEditableTable extends PkFormAssociatedElement {
	constructor(..._args) {
		super(..._args);
		this.columns = [];
		this.rows = [];
		this.allowAdd = true;
		this.allowDelete = true;
		this.allowReorder = true;
		this.allowInsert = true;
		this.maxRows = null;
		this.addRowLabel = "";
		this.fieldName = "";
		this.cellErrors = {};
		this.newRowDefaults = {};
		this.modifyColumn = null;
		this.modifyRow = null;
		this.getRowMenuItems = null;
		this.internalRows = [];
		this.dndReady = false;
		this.generatedCellModes = /* @__PURE__ */ new Map();
		this.rowNames = /* @__PURE__ */ new Map();
		this.dndController = new EditableTableDndController({ onReorderTo: (orderedIds) => {
			this.commitReorderByIds(orderedIds);
		} });
		this.dndIdleId = null;
		this.dndTimeoutId = null;
		this.dndRowSignature = "";
		this.lastFocused = null;
		this.pressedCell = null;
	}
	static {
		this.styles = pkEditableTableStyles;
	}
	static get validators() {
		return [...super.validators, RequiredValidator()];
	}
	willUpdate(changed) {
		if (changed.has("rows")) {
			const incoming = Array.isArray(this.rows) ? this.rows : [];
			const previous = this.internalRows;
			this.internalRows = incoming.map((row, index) => {
				const existingId = typeof row._id === "string" ? row._id : typeof previous[index]?._id === "string" ? String(previous[index]._id) : nextRowId();
				return {
					...row,
					_id: existingId
				};
			});
			this.syncGeneratedModesFromRows();
			this.syncFormValue();
		}
		if (changed.has("allowReorder") || changed.has("disabled")) this.scheduleDndHydration();
		super.willUpdate(changed);
	}
	firstUpdated(changed) {
		super.firstUpdated(changed);
		this.scheduleDndHydration();
	}
	shouldUpdate(changed) {
		if (this.dndController.isSessionActive) return false;
		return super.shouldUpdate(changed);
	}
	updated(changed) {
		super.updated(changed);
		if (this.dndReady && this.allowReorder && !this.disabled) {
			if (!this.dndController.isSessionActive) this.syncDndSortables();
		} else if (this.dndController.isActive && (!this.allowReorder || this.disabled || !this.dndReady)) {
			this.dndController.destroy();
			this.dndRowSignature = "";
		}
	}
	connectedCallback() {
		super.connectedCallback();
		if (this.hasUpdated) this.scheduleDndHydration();
	}
	disconnectedCallback() {
		this.cancelDndHydration();
		this.dndController.destroy();
		this.dndReady = false;
		super.disconnectedCallback();
	}
	/** Serialized rows, used for form submission and required validation (empty when no rows). */
	get value() {
		return this.internalRows.length ? JSON.stringify(this.cleanRows()) : "";
	}
	get validColumns() {
		return (Array.isArray(this.columns) ? this.columns : []).filter((column) => {
			return typeof column?.name === "string" && column.name.trim() !== "";
		});
	}
	get generatedColumns() {
		return this.validColumns.filter(isGeneratedColumn);
	}
	get showActionsColumn() {
		return this.allowReorder || this.allowDelete || this.allowInsert || Boolean(this.getRowMenuItems);
	}
	cleanRows() {
		return this.internalRows.map((row) => {
			const { _id, ...rest } = row;
			return rest;
		});
	}
	/**
	* Public cell write path for slotted / framework-projected custom cells.
	* Prefer this over mutating `rows` locally so generated columns + events stay in sync.
	*/
	setCellValue(rowIndex, columnName, value) {
		const row = this.internalRows[rowIndex];
		if (!row) return;
		const base = this.validColumns.find((column) => column.name === columnName);
		if (!base) return;
		this.updateCell(rowIndex, this.resolveColumn(row, base, rowIndex), value);
	}
	resolveColumn(row, column, rowIndex) {
		const patch = this.modifyColumn?.(row, column.name, column, rowIndex);
		if (!patch || typeof patch !== "object") return column;
		return {
			...column,
			...patch,
			name: column.name
		};
	}
	/** A cell control's accessible name: its column, then its row, such as "Status, Phone". */
	cellLabel(column, rowIndex) {
		const columnLabel = column.label ?? column.name;
		const rowName = this.rowNames.get(rowIndex);
		return rowName ? `${columnLabel}, ${rowName}` : columnLabel;
	}
	resolveRowModifier(row, rowIndex) {
		const patch = this.modifyRow?.(row, rowIndex);
		if (!patch || typeof patch !== "object") return {};
		return patch;
	}
	resolveRowMenuItems(row, rowIndex) {
		const items = this.getRowMenuItems?.(row, rowIndex);
		return Array.isArray(items) ? items.filter((item) => item && typeof item.label === "string") : [];
	}
	syncGeneratedModesFromRows() {
		const generated = this.generatedColumns;
		if (this.internalRows.length === 0 || generated.length === 0) {
			this.generatedCellModes.clear();
			return;
		}
		const validKeys = /* @__PURE__ */ new Set();
		for (const row of this.internalRows) {
			const rowId = String(row._id);
			for (const column of generated) {
				const key = getGeneratedCellKey(rowId, column.name);
				validKeys.add(key);
				if (this.generatedCellModes.has(key)) continue;
				this.generatedCellModes.set(key, isEmptyCellValue(row[column.name]) ? GENERATED_CELL_MODE.EMPTY : GENERATED_CELL_MODE.SEEDED);
			}
		}
		for (const key of [...this.generatedCellModes.keys()]) if (!validKeys.has(key)) this.generatedCellModes.delete(key);
	}
	syncFormValue() {
		const serialized = JSON.stringify(this.cleanRows());
		this.setFormValue(serialized, serialized);
	}
	restoreFormState(state) {
		if (typeof state !== "string") return;
		try {
			const parsed = JSON.parse(state);
			if (Array.isArray(parsed)) this.rows = parsed;
		} catch {}
	}
	/**
	* Inner cell controls (lightswitch, checkbox, select, pickers, inputs) all
	* dispatch `pk-change`/`input`/`change` with `bubbles` + `composed`, so those
	* events would otherwise escape this component's shadow root and masquerade as
	* the table's own events. Consumers bind `pk-change` and read `detail.rows`; a
	* leaked lightswitch `pk-change` carries `{ checked }` (no `rows`), which would
	* reset `rows` to `undefined` and wipe every row. We stop them at the table
	* wrapper — cell `@pk-change`/`@input` handlers already ran at their target, and
	* the table re-dispatches its own `{ rows }` payload from the host in emitChange.
	*/
	stopInnerControlEvent(event) {
		if (event.target !== this) event.stopPropagation();
	}
	emitChange() {
		const rows = this.internalRows.map((row) => ({ ...row }));
		this.rows = rows;
		this.syncFormValue();
		this.dispatchEvent(new CustomEvent("pk-change", {
			detail: { rows },
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("input", {
			bubbles: true,
			composed: true
		}));
		this.dispatchEvent(new Event("change", {
			bubbles: true,
			composed: true
		}));
	}
	emitCellChange(rowIndex, columnName, value, row) {
		this.dispatchEvent(new CustomEvent("pk-cell-change", {
			detail: {
				rowIndex,
				columnName,
				value,
				row
			},
			bubbles: true,
			composed: true
		}));
	}
	commitRows(next, cellChanges = []) {
		this.internalRows = next;
		this.emitChange();
		for (const change of cellChanges) this.emitCellChange(change.rowIndex, change.columnName, change.value, change.row);
	}
	updateCell(rowIndex, column, value) {
		const row = this.internalRows[rowIndex];
		if (!row) return;
		if (column.type === "radio") {
			const nextChecked = Boolean(value);
			const allowUnselect = Boolean(column.allowUnselect);
			const next = this.internalRows.map((item) => ({ ...item }));
			const cellChanges = [];
			if (nextChecked) next.forEach((item, index) => {
				const target = index === rowIndex;
				if (Boolean(item[column.name]) !== target) {
					next[index] = {
						...item,
						[column.name]: target
					};
					cellChanges.push({
						rowIndex: index,
						columnName: column.name,
						value: target,
						row: this.internalRows[index]
					});
				}
			});
			else if (allowUnselect && Boolean(row[column.name])) {
				next[rowIndex] = {
					...row,
					[column.name]: false
				};
				cellChanges.push({
					rowIndex,
					columnName: column.name,
					value: false,
					row
				});
			} else return;
			if (cellChanges.length === 0) return;
			this.commitRows(next, cellChanges);
			return;
		}
		if (isGeneratedColumn(column)) this.generatedCellModes.set(getGeneratedCellKey(String(row._id), column.name), isEmptyCellValue(value) ? GENERATED_CELL_MODE.EMPTY : GENERATED_CELL_MODE.MANUAL);
		const sourceUpdate = { [column.name]: value };
		const derivedUpdates = {};
		for (const targetColumn of this.generatedColumns) {
			if (targetColumn.source !== column.name) continue;
			const targetKey = getGeneratedCellKey(String(row._id), targetColumn.name);
			const currentTargetValue = row[targetColumn.name];
			const existingMode = this.generatedCellModes.get(targetKey) ?? (isEmptyCellValue(currentTargetValue) ? GENERATED_CELL_MODE.EMPTY : GENERATED_CELL_MODE.SEEDED);
			if (existingMode === GENERATED_CELL_MODE.MANUAL || existingMode === GENERATED_CELL_MODE.SEEDED) continue;
			if (targetColumn.type === "handle") {
				derivedUpdates[targetColumn.name] = generateHandle(String(value ?? ""));
				this.generatedCellModes.set(targetKey, GENERATED_CELL_MODE.AUTO);
			} else if (targetColumn.type === "value") {
				derivedUpdates[targetColumn.name] = value;
				this.generatedCellModes.set(targetKey, GENERATED_CELL_MODE.AUTO);
			}
		}
		const allUpdates = {
			...sourceUpdate,
			...derivedUpdates
		};
		if (!Object.entries(allUpdates).some(([key, nextValue]) => row[key] !== nextValue)) return;
		const next = this.internalRows.slice();
		next[rowIndex] = {
			...row,
			...allUpdates
		};
		const cellChanges = Object.entries(allUpdates).map(([columnName, nextValue]) => ({
			rowIndex,
			columnName,
			value: nextValue,
			row
		}));
		this.commitRows(next, cellChanges);
	}
	canAddRow(currentCount = this.internalRows.length) {
		if (this.disabled || !this.allowAdd) return false;
		if (this.maxRows != null && Number.isFinite(this.maxRows) && currentCount >= this.maxRows) return false;
		return true;
	}
	createEmptyRow() {
		if (!this.canAddRow()) return null;
		const row = {
			_id: nextRowId(),
			...this.newRowDefaults && typeof this.newRowDefaults === "object" ? this.newRowDefaults : {}
		};
		for (const column of this.validColumns) if (!(column.name in row)) row[column.name] = defaultValueForColumn(column);
		return row;
	}
	addRow() {
		const row = this.createEmptyRow();
		if (!row) return;
		this.internalRows = [...this.internalRows, row];
		this.syncGeneratedModesFromRows();
		this.emitChange();
		this.focusRowField(String(row._id));
	}
	rememberFocus(event) {
		if (event.target instanceof HTMLElement && !event.target.matches(CELL_SELECTOR)) this.lastFocused = event.target;
	}
	/**
	* Craft only sees the table as the focused element, and focuses it again when a modal or notification closes.
	* Return to the control that was in use, instead of the first one.
	*/
	focus(options) {
		if (!this.matches(":focus-within")) this.lastFocused?.focus(options);
		if (!this.matches(":focus-within")) super.focus(options);
	}
	findRow(rowId) {
		return this.renderRoot.querySelector(`tr[data-row-id="${CSS.escape(rowId)}"]`);
	}
	/**
	* Focus a new row's first field, so typing goes into the row instead of pressing the add button again.
	* Custom cells are skipped. Their content is the host's, may only be a button, and can arrive after the row.
	*/
	async focusRowField(rowId) {
		await this.updateComplete;
		const field = this.findRow(rowId)?.querySelector(".cell-pk-control, .cell-check > *");
		await field?.updateComplete;
		field?.focus();
	}
	/** Insert a blank row at `index` (0 = above first row). No-ops when add is disallowed. */
	insertRowAt(index) {
		const row = this.createEmptyRow();
		if (!row) return;
		const clamped = Math.max(0, Math.min(index, this.internalRows.length));
		const next = this.internalRows.slice();
		next.splice(clamped, 0, row);
		this.internalRows = next;
		this.syncGeneratedModesFromRows();
		this.emitChange();
	}
	removeRow(rowIndex) {
		if (this.disabled || !this.allowDelete) return;
		const rowId = String(this.internalRows[rowIndex]?._id);
		this.internalRows = this.internalRows.filter((_, index) => index !== rowIndex);
		this.syncGeneratedModesFromRows();
		this.emitChange();
		this.focusAfterRemoval(rowId, rowIndex);
	}
	/** The focused Delete button goes with its row, so focus the next row's, or the add button after the last row. */
	async focusAfterRemoval(rowId, rowIndex) {
		await this.updateComplete;
		if (this.findRow(rowId)) return;
		const deleteButtons = this.renderRoot.querySelectorAll(".action-delete");
		(deleteButtons[rowIndex] ?? this.renderRoot.querySelector(".add-row") ?? deleteButtons[deleteButtons.length - 1])?.focus();
	}
	/** Focus moves to the next Delete button, so holding Enter would otherwise delete row after row. */
	ignoreRepeatedEnter(event) {
		if (event.repeat && event.key === "Enter") event.preventDefault();
	}
	/**
	* The table delegates focus, so pressing something that can't take it focuses the first field instead, and typing
	* then changes that field. It can also scroll the page before the click lands. Safari treats buttons, links and
	* checkboxes this way too, unless they have a `tabindex`.
	*/
	handleMouseDown(event) {
		if (event.defaultPrevented) return;
		const path = event.composedPath();
		const inside = path.slice(0, path.indexOf(this)).filter((node) => node instanceof HTMLElement);
		const cellIndex = inside.findIndex((element) => element.getRootNode() === this.renderRoot && element.matches(CELL_SELECTOR));
		if (cellIndex === -1) {
			event.preventDefault();
			return;
		}
		const cell = inside[cellIndex];
		const content = inside.slice(0, cellIndex);
		const control = content.find((element) => element.matches(FOCUSABLE_SELECTOR));
		if (control && !control.matches("[data-pk], [tabindex]") && !content.some((element) => element.isContentEditable)) control.tabIndex = 0;
		const field = !control && event.button === 0 ? cell.querySelector(".cell-pk-control") : null;
		if (field) {
			event.preventDefault();
			field.focus();
			moveCaretToEnd(field);
			return;
		}
		this.pressedCell?.removeAttribute("tabindex");
		this.pressedCell = cell;
		cell.tabIndex = -1;
	}
	releasePressedCell(event) {
		if (event.relatedTarget !== this.pressedCell) {
			this.pressedCell?.removeAttribute("tabindex");
			this.pressedCell = null;
		}
	}
	/**
	* Craft EditableTable paste: intercept only when the clipboard has tabs/newlines.
	* Listens on the scroll wrapper so events compose out of cell control shadows.
	*/
	handleTablePaste(event) {
		if (this.disabled || !event.clipboardData) return;
		const data = trimClipboardText(event.clipboardData.getData("text/plain") || event.clipboardData.getData("Text") || "");
		if (!isMultiCellClipboard(data)) return;
		const path = event.composedPath();
		let cell = null;
		let row = null;
		for (const node of path) {
			if (node instanceof HTMLTableCellElement && node.tagName === "TD" && !node.classList.contains("actions")) cell = node;
			if (node instanceof HTMLTableRowElement && node.dataset.rowId) {
				row = node;
				break;
			}
		}
		if (!cell || !row) return;
		const rowIndex = this.internalRows.findIndex((item) => String(item._id) === row.dataset.rowId);
		const columnIndex = [...row.querySelectorAll(":scope > td:not(.actions)")].indexOf(cell);
		if (rowIndex < 0 || columnIndex < 0) return;
		const column = this.validColumns[columnIndex];
		if (!column || !columnInterceptsPaste(column)) return;
		event.preventDefault();
		event.stopPropagation();
		this.importTsvData(data, rowIndex, columnIndex);
	}
	/**
	* Apply a TSV grid starting at `[startRowIndex, startColumnIndex]`.
	* Skips non-textual columns (checkbox etc.) but still advances the column
	* cursor — same as Craft writing only into matching `textarea`/`input`s.
	*/
	importTsvData(data, startRowIndex, startColumnIndex) {
		const grid = parseTsvClipboard(data);
		if (grid.length === 0) return;
		const columns = this.validColumns;
		if (columns.length === 0 || startColumnIndex >= columns.length) return;
		const next = this.internalRows.map((row) => ({ ...row }));
		let rowIndex = startRowIndex;
		let mutated = false;
		for (let lineIndex = 0; lineIndex < grid.length; lineIndex++) {
			if (rowIndex >= next.length) {
				if (!this.canAddRow(next.length)) break;
				const created = {
					_id: nextRowId(),
					...this.newRowDefaults && typeof this.newRowDefaults === "object" ? this.newRowDefaults : {}
				};
				for (const column of columns) if (!(column.name in created)) created[column.name] = defaultValueForColumn(column);
				next.push(created);
				mutated = true;
			}
			const cells = grid[lineIndex] ?? [];
			const row = next[rowIndex];
			if (!row) break;
			let rowPatch = null;
			for (let cellIndex = 0; cellIndex < cells.length; cellIndex++) {
				const column = columns[startColumnIndex + cellIndex];
				if (!column) break;
				if (!columnAcceptsPasteImport(column)) continue;
				const value = cells[cellIndex] ?? "";
				if (row[column.name] === value) continue;
				rowPatch = rowPatch ?? {};
				rowPatch[column.name] = value;
			}
			if (rowPatch) {
				next[rowIndex] = {
					...row,
					...rowPatch
				};
				mutated = true;
			}
			rowIndex += 1;
		}
		if (!mutated) return;
		this.internalRows = next;
		this.syncGeneratedModesFromRows();
		this.emitChange();
	}
	moveRow(rowIndex, direction) {
		const target = rowIndex + direction;
		if (this.disabled || target < 0 || target >= this.internalRows.length) return;
		const rowId = String(this.internalRows[rowIndex]._id);
		const trigger = this.renderRoot.querySelector(`tr[data-row-id="${CSS.escape(rowId)}"] pk-button[slot="trigger"]`);
		this.commitReorder(rowIndex, target);
		this.updateComplete.then(() => {
			if (trigger?.isConnected) trigger.focus({ preventScroll: true });
		});
	}
	commitReorder(fromIndex, toIndex) {
		if (this.disabled || fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= this.internalRows.length || toIndex >= this.internalRows.length) return;
		const next = this.internalRows.slice();
		const [moved] = next.splice(fromIndex, 1);
		next.splice(toIndex, 0, moved);
		this.internalRows = next;
		this.emitChange();
	}
	/**
	* Apply DOM-seated order after pointer drag. Uses stable `_id`s so a floated
	* source row left in the tbody can't skew from/to index arithmetic — and so a
	* cancelled drag that briefly moved the placeholder can't desync data vs DOM.
	*/
	commitReorderByIds(orderedIds) {
		if (this.disabled || orderedIds.length === 0) return;
		const byId = new Map(this.internalRows.map((row) => [String(row._id), row]));
		if (orderedIds.length !== byId.size) return;
		const next = [];
		for (const id of orderedIds) {
			const row = byId.get(id);
			if (!row) return;
			next.push(row);
		}
		if (next.every((row, index) => row === this.internalRows[index])) return;
		this.internalRows = next;
		this.emitChange();
	}
	scheduleDndHydration() {
		this.cancelDndHydration();
		if (!this.allowReorder || this.disabled) {
			this.dndReady = false;
			this.dndController.destroy();
			return;
		}
		if (this.dndReady) return;
		const enableDnd = () => {
			this.dndIdleId = null;
			this.dndTimeoutId = null;
			this.dndReady = true;
		};
		if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") this.dndIdleId = window.requestIdleCallback(enableDnd, { timeout: 1200 });
		else this.dndTimeoutId = setTimeout(enableDnd, 250);
	}
	cancelDndHydration() {
		if (this.dndIdleId !== null && typeof window !== "undefined" && typeof window.cancelIdleCallback === "function") {
			window.cancelIdleCallback(this.dndIdleId);
			this.dndIdleId = null;
		}
		if (this.dndTimeoutId !== null) {
			clearTimeout(this.dndTimeoutId);
			this.dndTimeoutId = null;
		}
	}
	syncDndSortables() {
		if (this.dndController.isSessionActive) return;
		const signature = `${this.internalRows.map((row) => String(row._id)).join("\0")}|${this.disabled ? "1" : "0"}`;
		if (signature === this.dndRowSignature && this.dndController.isActive) return;
		const rows = [...this.renderRoot.querySelectorAll("tr[data-row-id]:not([data-pk-dnd-placeholder])")];
		this.dndController.sync(rows.map((row) => ({
			id: row.dataset.rowId ?? "",
			element: row,
			handle: row.querySelector(".action-handle") ?? void 0
		})).filter((row) => row.id !== ""), this.disabled);
		this.dndRowSignature = signature;
	}
	getCellErrors(rowIndex, columnName) {
		const prefixed = this.fieldName ? this.cellErrors?.[`${this.fieldName}.${rowIndex}.${columnName}`] : void 0;
		const bare = this.cellErrors?.[`${rowIndex}.${columnName}`];
		const errors = prefixed ?? bare;
		if (!errors) return [];
		return Array.isArray(errors) ? errors.map(String) : [String(errors)];
	}
	readValueFromEvent(event) {
		const detail = event.detail;
		if (detail && "value" in detail) return String(detail.value ?? "");
		return String(event.target.value ?? "");
	}
	readCheckedFromEvent(event) {
		const detail = event.detail;
		if (detail && "checked" in detail) return Boolean(detail.checked);
		return Boolean(event.target.checked);
	}
	renderOptionElements(column) {
		return normalizeOptions(column.options).map((option) => {
			return html`<pk-option value=${option.value}>${option.label}</pk-option>`;
		});
	}
	renderSelectLike(column, value, rowIndex, invalid, { combobox = false } = {}) {
		const current = String(value ?? "");
		if (combobox) return html`<pk-combobox
                class="cell-pk-control"
                size="sm"
                width="full"
                allow-custom-value
                .value=${current}
                placeholder=${column.placeholder ?? ""}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		}}
            >
                ${this.renderOptionElements(column)}
            </pk-combobox>`;
		return html`<pk-select
            class="cell-pk-control"
            size="xxs"
            width="full"
            .value=${current}
            placeholder=${column.placeholder ?? ""}
            ?disabled=${this.disabled}
            ?invalid=${invalid}
            aria-label=${this.cellLabel(column, rowIndex)}
            @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		}}
        >
            ${this.renderOptionElements(column)}
        </pk-select>`;
	}
	renderCell(column, row, rowIndex, invalid) {
		const value = row[column.name];
		const type = column.type ?? "text";
		const onInput = (event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		};
		if (isCustomColumn(column)) return html`<div class="cell-slot">
                <slot name=${getCustomCellSlotName(String(row._id), column.name)}></slot>
            </div>`;
		if (type === "heading") return html`<div class="cell-static cell-heading">${String(value ?? "")}</div>`;
		if (type === "label") return html`<div class="cell-static">${String(value ?? "")}</div>`;
		if (type === "textarea") return html`<pk-textarea
                class="cell-pk-control"
                fit-cell
                size="sm"
                rows="1"
                .value=${String(value ?? "")}
                placeholder=${column.placeholder ?? nothing}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @input=${onInput}
            ></pk-textarea>`;
		if (type === "date") return html`<pk-date-picker
                class="cell-pk-control"
                with-clear
                size="sm"
                width="full"
                .value=${String(value ?? "")}
                placeholder=${column.placeholder ?? ""}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		}}
            ></pk-date-picker>`;
		if (type === "time") return html`<pk-time-picker
                class="cell-pk-control"
                with-clear
                size="sm"
                width="full"
                .value=${String(value ?? "")}
                placeholder=${column.placeholder ?? ""}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		}}
            ></pk-time-picker>`;
		if (type === "number" || type === "email" || type === "url") return html`<pk-input
                class="cell-pk-control"
                fit-cell
                size="xs"
                type=${type}
                step=${type === "number" ? "any" : nothing}
                .value=${String(value ?? "")}
                placeholder=${column.placeholder ?? nothing}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @input=${onInput}
            ></pk-input>`;
		if (type === "select") return this.renderSelectLike(column, value, rowIndex, invalid);
		if (type === "combobox") return this.renderSelectLike(column, value, rowIndex, invalid, { combobox: true });
		if (type === "checkbox") return html`<div class="cell-check">
                <pk-checkbox
                    aria-label=${this.cellLabel(column, rowIndex)}
                    .checked=${Boolean(value)}
                    ?disabled=${this.disabled}
                    ?invalid=${invalid}
                    @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readCheckedFromEvent(event));
		}}
                ></pk-checkbox>
            </div>`;
		if (type === "radio") return html`<div class="cell-check">
                <pk-checkbox
                    aria-label=${this.cellLabel(column, rowIndex)}
                    .checked=${Boolean(value)}
                    ?disabled=${this.disabled}
                    ?invalid=${invalid}
                    @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readCheckedFromEvent(event));
		}}
                ></pk-checkbox>
            </div>`;
		if (type === "lightswitch") return html`<div class="cell-check cell-check--switch">
                <pk-lightswitch
                    size="sm"
                    aria-label=${this.cellLabel(column, rowIndex)}
                    .checked=${Boolean(value)}
                    ?disabled=${this.disabled}
                    ?invalid=${invalid}
                    @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readCheckedFromEvent(event));
		}}
                ></pk-lightswitch>
            </div>`;
		if (type === "color") return html`<pk-color-input
                class="cell-pk-control"
                fit-cell
                size="xs"
                .value=${String(value ?? "")}
                ?disabled=${this.disabled}
                ?invalid=${invalid}
                aria-label=${this.cellLabel(column, rowIndex)}
                @pk-change=${(event) => {
			this.updateCell(rowIndex, column, this.readValueFromEvent(event));
		}}
            ></pk-color-input>`;
		return html`<pk-input
            class="cell-pk-control"
            fit-cell
            size="xs"
            type="text"
            ?mono=${type === "handle" || type === "value"}
            .value=${String(value ?? "")}
            placeholder=${column.placeholder ?? nothing}
            ?disabled=${this.disabled}
            ?invalid=${invalid}
            aria-label=${this.cellLabel(column, rowIndex)}
            @input=${onInput}
        ></pk-input>`;
	}
	renderExtraMenuItems(row, rowIndex) {
		const items = this.resolveRowMenuItems(row, rowIndex);
		if (items.length === 0) return nothing;
		return html`${items.map((item) => {
			const iconHtml = startIconHtml(item.icon);
			return html`<pk-dropdown-item
                type=${item.type ?? "normal"}
                value=${item.value ?? item.action ?? ""}
                radio-group=${item.radioGroup ?? nothing}
                ?checked=${Boolean(item.checked)}
                ?disabled=${this.disabled || Boolean(item.disabled)}
                @pk-select=${() => {
				if (this.disabled || item.disabled) return;
				this.dispatchEvent(new CustomEvent("pk-row-menu-select", {
					detail: {
						rowIndex,
						row,
						item,
						action: String(item.action ?? item.value ?? ""),
						value: String(item.value ?? "")
					},
					bubbles: true,
					composed: true
				}));
			}}
            >
                ${iconHtml ? unsafeHTML(iconHtml) : nothing}
                ${item.label}
            </pk-dropdown-item>`;
		})}`;
	}
	renderRow(row, rowIndex) {
		const columns = this.validColumns;
		const rowCount = this.internalRows.length;
		const rowId = String(row._id);
		const rowMod = this.resolveRowModifier(row, rowIndex);
		const rowName = getRowAccessibleName(row, columns, rowIndex, rowMod.title);
		this.rowNames.set(rowIndex, rowName);
		const extraMenuItems = this.resolveRowMenuItems(row, rowIndex);
		const showRowMenu = this.allowReorder || this.allowInsert || extraMenuItems.length > 0;
		const insertDisabled = this.disabled || !this.canAddRow();
		return html`<tr
            data-row-id=${rowId}
            data-tone=${rowMod.tone || nothing}
            class=${rowMod.class ? classMap(Object.fromEntries(rowMod.class.split(/\s+/).filter(Boolean).map((token) => [token, true]))) : nothing}
            aria-label=${rowMod.title || nothing}
        >
            ${columns.map((column) => {
			const resolved = this.resolveColumn(row, column, rowIndex);
			const errors = this.getCellErrors(rowIndex, column.name);
			const columnClass = resolved.class || column.class || "";
			return html`<td
                    class=${classMap({
				thin: isThinColumn(resolved),
				"has-error": errors.length > 0,
				...columnClass ? Object.fromEntries(columnClass.split(/\s+/).filter(Boolean).map((token) => [token, true])) : {}
			})}
                    style=${resolved.width || column.width ? `width: ${resolved.width || column.width}` : nothing}
                >
                    ${this.renderCell(resolved, row, rowIndex, errors.length > 0)}
                </td>`;
		})}
            ${this.showActionsColumn ? html`<td class="actions">
                    <div class="row-actions">
                        ${this.allowReorder ? html`
                                <span
                                    class=${classMap({
			"action-handle": true,
			"is-pending": !this.dndReady
		})}
                                >
                                    <pk-button
                                        type="button"
                                        class="action-btn"
                                        variant="none"
                                        size="xs"
                                        aria-label=${!this.dndReady && !this.disabled ? "Preparing drag…" : `Reorder ${rowName}`}
                                        ?disabled=${this.disabled || !this.dndReady}
                                    >${unsafeHTML(START_GRIP_MOVE_ICON)}</pk-button>
                                </span>` : nothing}
                        ${showRowMenu ? html`<pk-dropdown-menu size="sm" placement="bottom-end" side-offset="2">
                                    <pk-button
                                        slot="trigger"
                                        type="button"
                                        class="action-btn"
                                        variant="none"
                                        size="xs"
                                        aria-label=${`Actions for ${rowName}`}
                                        ?disabled=${this.disabled}
                                    >${unsafeHTML(START_ELLIPSIS_ICON)}</pk-button>
                                    ${this.renderExtraMenuItems(row, rowIndex)}
                                    ${this.allowInsert ? html`
                                            <pk-dropdown-item
                                                ?disabled=${insertDisabled}
                                                @pk-select=${() => {
			this.insertRowAt(rowIndex);
		}}
                                            >
                                                ${unsafeHTML(START_PLUS_ICON)}
                                                Insert above
                                            </pk-dropdown-item>
                                            <pk-dropdown-item
                                                ?disabled=${insertDisabled}
                                                @pk-select=${() => {
			this.insertRowAt(rowIndex + 1);
		}}
                                            >
                                                ${unsafeHTML(START_PLUS_ICON)}
                                                Insert below
                                            </pk-dropdown-item>` : nothing}
                                    ${this.allowReorder ? html`
                                            <pk-dropdown-item
                                                ?disabled=${this.disabled || rowIndex === 0}
                                                @pk-select=${() => {
			this.moveRow(rowIndex, -1);
		}}
                                            >
                                                ${unsafeHTML(START_ARROW_UP_ICON)}
                                                Move up
                                            </pk-dropdown-item>
                                            <pk-dropdown-item
                                                ?disabled=${this.disabled || rowIndex === rowCount - 1}
                                                @pk-select=${() => {
			this.moveRow(rowIndex, 1);
		}}
                                            >
                                                ${unsafeHTML(START_ARROW_DOWN_ICON)}
                                                Move down
                                            </pk-dropdown-item>` : nothing}
                                </pk-dropdown-menu>` : nothing}
                        ${this.allowDelete ? html`<pk-button
                                type="button"
                                class="action-btn action-delete"
                                variant="none"
                                size="xs"
                                aria-label=${`Delete ${rowName}`}
                                ?disabled=${this.disabled}
                                @keydown=${this.ignoreRepeatedEnter}
                                @click=${() => {
			this.removeRow(rowIndex);
		}}
                            >${unsafeHTML(START_XMARK_ICON)}</pk-button>` : nothing}
                    </div>
                </td>` : nothing}
        </tr>`;
	}
	render() {
		const columns = this.validColumns;
		return html`
            <div
                class="et-scroll"
                @pk-change=${this.stopInnerControlEvent}
                @pk-clear=${this.stopInnerControlEvent}
                @input=${this.stopInnerControlEvent}
                @change=${this.stopInnerControlEvent}
                @paste=${this.handleTablePaste}
                @mousedown=${this.handleMouseDown}
                @focusin=${this.rememberFocus}
                @focusout=${this.releasePressedCell}
            >
                <table class="et">
                    <thead>
                        <tr>
                            ${columns.map((column) => {
			const columnClass = column.class || "";
			return html`<th
                                    class=${classMap({
				thin: isThinColumn(column),
				...columnClass ? Object.fromEntries(columnClass.split(/\s+/).filter(Boolean).map((token) => [token, true])) : {}
			})}
                                    style=${column.width ? `width: ${column.width}` : nothing}
                                >
                                    ${column.label ?? column.name}
                                    ${column.required ? html`<span class="required">*</span>` : nothing}
                                </th>`;
		})}
                            ${this.showActionsColumn ? html`<th class="actions"></th>` : nothing}
                        </tr>
                    </thead>
                    <tbody>
                        ${repeat(this.internalRows, (row) => String(row._id), (row, index) => this.renderRow(row, index))}
                    </tbody>
                </table>
            </div>
            ${this.allowAdd ? html`<pk-button
                    type="button"
                    class="add-row"
                    variant="dashed"
                    ?disabled=${this.disabled}
                    @click=${() => {
			this.addRow();
		}}
                >
                    ${unsafeHTML(START_PLUS_ICON)}
                    ${this.addRowLabel || "Add row"}
                </pk-button>` : nothing}
        `;
	}
};
__decorate([property({ attribute: false })], PkEditableTable.prototype, "columns", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "rows", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "allow-add"
})], PkEditableTable.prototype, "allowAdd", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "allow-delete"
})], PkEditableTable.prototype, "allowDelete", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "allow-reorder"
})], PkEditableTable.prototype, "allowReorder", void 0);
__decorate([property({
	type: Boolean,
	reflect: true,
	attribute: "allow-insert"
})], PkEditableTable.prototype, "allowInsert", void 0);
__decorate([property({
	type: Number,
	attribute: "max-rows"
})], PkEditableTable.prototype, "maxRows", void 0);
__decorate([property({ attribute: "add-row-label" })], PkEditableTable.prototype, "addRowLabel", void 0);
__decorate([property({ attribute: "field-name" })], PkEditableTable.prototype, "fieldName", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "cellErrors", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "newRowDefaults", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "modifyColumn", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "modifyRow", void 0);
__decorate([property({ attribute: false })], PkEditableTable.prototype, "getRowMenuItems", void 0);
__decorate([state()], PkEditableTable.prototype, "internalRows", void 0);
__decorate([state()], PkEditableTable.prototype, "dndReady", void 0);
PkEditableTable = __decorate([customElement("pk-editable-table")], PkEditableTable);
//#endregion
export { nextRowId as a, isCustomColumn as i, BUILTIN_COLUMN_TYPES as n, getCustomCellSlotName as r, PkEditableTable as t };

//# sourceMappingURL=pk-editable-table-Bmza9-Ax.js.map