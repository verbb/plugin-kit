import { html } from "lit";
//#region src/icons/checkbox-indicators.ts
/** Craft checkbox tick — matches plugin-kit-react Checkbox.tsx */
function renderCheckboxCheckIcon() {
	return html`
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" viewBox="0 0 640 640">
            <path
                fill="currentColor"
                d="M557.5 192L534.9 214.6L278.9 470.6C266.4 483.1 246.1 483.1 233.6 470.6L105.6 342.6L83 320L128.3 274.7C129.6 276 172.3 318.7 256.3 402.7L489.7 169.3L512.3 146.7L557.6 192z"
            />
        </svg>
    `;
}
/** Craft checkbox indeterminate mark — matches plugin-kit-react Checkbox.tsx */
function renderCheckboxIndeterminateIcon() {
	return html`
        <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" viewBox="0 0 640 640">
            <path fill="currentColor" d="M96 352V288H544V352H96z" />
        </svg>
    `;
}
//#endregion
export { renderCheckboxIndeterminateIcon as n, renderCheckboxCheckIcon as t };

//# sourceMappingURL=checkbox-indicators-BYA7y3kM.js.map