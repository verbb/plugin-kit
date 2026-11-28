import { html } from 'lit';
import { customElement, property } from '../../decorators.js';
import { PkElement } from '../../base/pk-element.js';
import '../status/pk-status.js';
import type { PkStatusVariant } from '../status/pk-status.js';
import { isKnownStatus, resolveStatusTone } from '../status/status-tones.js';
import { pkStatusLabelStyles } from './pk-status-label.styles.js';

/**
 * A Craft-style status badge with a dot and visible label.
 *
 * @slot - Status text. Defaults to the status value; casing is visual only.
 * @csspart base - Badge container
 * @csspart indicator - Status dot host
 * @csspart label - Visible label
 * @cssproperty --pk-status-label-color - Text colour override, including on selected surfaces.
 * @cssproperty --pk-status-label-background - Complete badge background override.
 * @cssproperty --pk-status-label-neutral-tint - Base tint for neutral badges; use white on selected surfaces.
 */
@customElement('pk-status-label')
export class PkStatusLabel extends PkElement {
    static override styles = pkStatusLabelStyles;

    /** Semantic status or named colour, independent of the visible label. Unknown values use neutral styling. */
    @property({ reflect: true }) status: PkStatusVariant = 'gray';

    override render() {
        const known = isKnownStatus(this.status);
        return html`<span
            part="base"
            class="base"
            data-tone=${resolveStatusTone(this.status)}
            data-indicator=${this.status}
        >
            <pk-status
                part="indicator"
                aria-hidden="true"
                .status=${known ? this.status : 'gray'}
            ></pk-status>
            <span part="label" class="label"><slot>${this.status}</slot></span>
        </span>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-status-label': PkStatusLabel;
    }
}
