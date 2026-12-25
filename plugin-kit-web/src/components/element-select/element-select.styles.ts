/**
 * Craft's element chips and selector modal live in the document and are styled by Craft, so the little that's added
 * to them goes there too.
 */
const styles = `
pk-element-select { display: block; }
.pk-element-select__content li > .chip > .chip-content > .label::after { content: var(--pk-element-type, none); margin-inline-start: 6px; color: var(--medium-text-color, var(--gray-550)); font-size: 12px; font-weight: 400; }
.pk-element-selector > .pk-element-selector__type { position: absolute; z-index: 1; inset-block-start: 0; inset-inline-start: 1px; box-sizing: border-box; width: 14.125rem; height: 71px; padding: 24px 8px 12px; background: var(--gray-050); border-block-end: 1px solid var(--hairline-color, rgba(51, 64, 77, .1)); }
.pk-element-selector > .header + .pk-element-selector__type { inset-block-start: 48px; }
.pk-element-selector > .body .content > .sidebar { inset-block-start: 71px; height: calc(100% - 71px); padding-block-start: 12px; }
.pk-element-selector--bar > .pk-element-selector__type { position: relative; inset: auto !important; width: 100%; height: 51px; padding: 8px 24px; }
.pk-element-selector--bar > .pk-element-selector__type + .body { height: calc(100% - 51px); }
.pk-element-selector--bar > .body .content > .sidebar { inset-block-start: 0; height: 100%; }
.pk-element-selector > .footer { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.pk-element-selector > .footer::before, .pk-element-selector > .footer::after { display: none; }
.pk-element-selector > .footer > .buttons { flex: none; float: none; margin: 0; }
.pk-element-selector > .footer > .buttons:empty { display: none; }
.pk-element-selector > .footer > .right { margin-inline-start: auto; }
.pk-element-selector__picks { display: flex; flex: 1 1 200px; flex-wrap: wrap; gap: 4px; min-width: 0; max-height: 64px; margin: 0; overflow: auto; }
.pk-element-selector__picks.hidden { display: none; }
.pk-element-selector__pick { display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; max-width: 220px; height: 30px; padding-inline: 10px 4px; border: 1px solid var(--gray-200); border-radius: var(--medium-border-radius, 4px); background: var(--white, #fff); }
.pk-element-selector__pick > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pk-element-selector__remove { display: grid; flex: none; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 3px; background: none; cursor: pointer; }
.pk-element-selector__remove:hover { background: var(--gray-100); }
.pk-element-selector__remove::before { margin: 0 !important; font-size: 10px; }
`;

const styleId = 'pk-element-select-styles';

export function adoptElementSelectStyles(): void {
    if (document.getElementById(styleId)) {
        return;
    }

    const element = document.createElement('style');
    element.id = styleId;
    element.textContent = styles;
    document.head.append(element);
}
