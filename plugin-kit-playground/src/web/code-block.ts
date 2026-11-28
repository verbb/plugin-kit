import '@verbb/plugin-kit-web/components/code-block.js';

import { codeBlockPlaygroundSpec } from '../catalog/specs/code-block.spec.js';
import { renderPlaygroundFromSpec } from './shell/render-playground-page.js';
import { codeBlockWebSectionRenderers } from './surfaces/web/code-block-sections.js';

export {
    codeBlockPlaygroundMeta,
    codeBlockPlaygroundSections,
} from '../catalog/data/meta-code-block.js';
export { codeBlockPlaygroundSpec } from '../catalog/specs/code-block.spec.js';

export function renderCodeBlockPlayground(root: HTMLElement): void {
    renderPlaygroundFromSpec(codeBlockPlaygroundSpec, codeBlockWebSectionRenderers, root);
}
