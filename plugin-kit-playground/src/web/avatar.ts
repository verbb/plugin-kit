import '@verbb/plugin-kit-web/components/avatar.js';

import { avatarPlaygroundSpec } from '../catalog/specs/avatar.spec.js';
import { renderPlaygroundFromSpec } from './shell/render-playground-page.js';
import { avatarWebSectionRenderers } from './surfaces/web/avatar-sections.js';

export {
    avatarPlaygroundMeta,
    avatarPlaygroundSections,
} from '../catalog/data/meta-avatar.js';
export { avatarPlaygroundSpec } from '../catalog/specs/avatar.spec.js';

export function renderAvatarPlayground(root: HTMLElement): void {
    renderPlaygroundFromSpec(avatarPlaygroundSpec, avatarWebSectionRenderers, root);
}
