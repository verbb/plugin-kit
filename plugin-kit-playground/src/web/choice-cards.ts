import '@verbb/plugin-kit-web/components/choice-cards.js';

import { choiceCardsPlaygroundSpec } from '../catalog/specs/choice-cards.spec.js';
import { renderPlaygroundFromSpec } from './shell/render-playground-page.js';
import { choiceCardsWebSectionRenderers } from './surfaces/web/choice-cards-sections.js';

export {
    choiceCardsPlaygroundMeta,
    choiceCardsPlaygroundSections,
} from '../catalog/data/meta-choice-cards.js';
export { choiceCardsPlaygroundSpec } from '../catalog/specs/choice-cards.spec.js';

export function renderChoiceCardsPlayground(root: HTMLElement): void {
    renderPlaygroundFromSpec(choiceCardsPlaygroundSpec, choiceCardsWebSectionRenderers, root);
}
