import '@verbb/plugin-kit-web/components/badge.js';

import { badgePlaygroundSpec } from '../catalog/specs/badge.spec.js';
import { renderPlaygroundFromSpec } from './shell/render-playground-page.js';
import { badgeWebSectionRenderers } from './surfaces/web/badge-sections.js';

export {
    badgePlaygroundMeta,
    badgePlaygroundSections,
} from '../catalog/data/meta-badge.js';
export { badgePlaygroundSpec } from '../catalog/specs/badge.spec.js';

export function renderBadgePlayground(root: HTMLElement): void {
    renderPlaygroundFromSpec(badgePlaygroundSpec, badgeWebSectionRenderers, root);
}
