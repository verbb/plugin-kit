//#region src/utils/focus-memory.ts
/** The deepest focused element, following focus into each component. */
var deepActiveElement = () => {
	let active = document.activeElement;
	while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
	return active instanceof HTMLElement ? active : null;
};
var contentOf = (control) => {
	return control.isContentEditable ? `${control.querySelectorAll("*").length}:${control.textContent}` : String(control.value ?? "");
};
/** Chrome selects all of a field's text when its component is focused, and Safari moves the caret of editable content to its start. */
var rememberCaret = (control) => {
	if (control instanceof HTMLInputElement || control instanceof HTMLTextAreaElement) {
		const { selectionStart, selectionEnd, selectionDirection } = control;
		return selectionStart === null ? null : () => control.setSelectionRange(selectionStart, selectionEnd, selectionDirection ?? void 0);
	}
	const selection = document.getSelection();
	if (!control.isContentEditable || !selection?.anchorNode || !selection.focusNode) return null;
	const { anchorNode, anchorOffset, focusNode, focusOffset } = selection;
	return () => {
		if (control.contains(anchorNode) && control.contains(focusNode)) document.getSelection()?.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
	};
};
/** Remember a focused control and its caret, for something that moves focus away and has to give it back. */
var rememberFocus = (control) => {
	const content = contentOf(control);
	const restoreCaret = rememberCaret(control);
	const isCurrent = () => contentOf(control) === content;
	return {
		control,
		isCurrent,
		restore: () => {
			if (!control.isConnected || control === document.body) return false;
			control.focus({ preventScroll: true });
			if (deepActiveElement() !== control) return false;
			if (isCurrent()) restoreCaret?.();
			return true;
		}
	};
};
//#endregion
export { rememberFocus as n, deepActiveElement as t };

//# sourceMappingURL=focus-memory-C80BQczn.js.map