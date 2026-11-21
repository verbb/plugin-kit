import { html, nothing } from 'lit';
import { customElement, property, query, state } from '../../decorators.js';

import { PkElement } from '../../base/pk-element.js';
import { HasSlotController } from '../../internal/has-slot.js';
import { pkBrowserFrameStyles } from './pk-browser-frame.styles.js';

export type PkBrowserFrameDots = 'neutral' | 'color' | 'none';
export type PkBrowserFrameDevice = 'desktop' | 'tablet' | 'phone';

const deviceIcons: Record<PkBrowserFrameDevice, ReturnType<typeof html>> = {
    desktop: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.5"></rect><path d="M9 20h6M12 16.5V20"></path></svg>`,
    tablet: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"></rect><path d="M11 17.5h2"></path></svg>`,
    phone: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="3" width="9" height="18" rx="2"></rect><path d="M11 17.5h2"></path></svg>`,
};

const refreshIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a7.5 7.5 0 10.8 6M19 4v4h-4"></path></svg>`;

const externalIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"></path></svg>`;

/**
 * A browser window around a preview: an address bar with window dots, and either slotted
 * content or a page loaded from `src`. Optional device buttons narrow the preview to tablet
 * or phone width.
 *
 * @slot - Preview content, used when `src` is empty.
 * @slot actions - Extra buttons at the end of the address bar. Use `pk-button` with `variant="transparent"`, which takes the bar's button styling.
 *
 * @event pk-change - The device changed through the device buttons.
 * @event pk-refresh - The Refresh button was pressed. A page from `src` reloads by itself; listen for this to refresh slotted content.
 * @event load - The page loaded from `src` finished loading.
 *
 * @csspart base - Window container.
 * @csspart bar - The address bar.
 * @csspart dots - The three window dots.
 * @csspart address - The address text or link.
 * @csspart devices - The device buttons.
 * @csspart actions - The Refresh button and slotted actions.
 * @csspart progress - The loading line under the bar.
 * @csspart viewport - Area around the preview, visible at tablet and phone widths.
 * @csspart content - The preview itself.
 * @csspart frame - The iframe, when `src` is set.
 *
 * @cssproperty --pk-browser-frame-height - Height of the iframe. Slotted content sizes itself.
 * @cssproperty --pk-browser-frame-tablet-width - Preview width for the tablet device.
 * @cssproperty --pk-browser-frame-phone-width - Preview width for the phone device.
 * @cssproperty --pk-browser-frame-bar-background - Address bar background.
 * @cssproperty --pk-browser-frame-background - Preview background.
 * @cssproperty --pk-browser-frame-radius - Window corner radius.
 */
@customElement('pk-browser-frame')
export class PkBrowserFrame extends PkElement {
    static override styles = pkBrowserFrameStyles;

    private readonly hasSlotController = new HasSlotController(this, 'actions');

    /** Address shown in the bar. */
    @property()
    url = '';

    /** Makes the address a link that opens in a new tab. */
    @property()
    href = '';

    /** `neutral` grey dots, `color` red, amber and green dots, or `none`. */
    @property({ reflect: true })
    dots: PkBrowserFrameDots = 'neutral';

    /** Page to load in an iframe instead of the slotted content. */
    @property()
    src = '';

    /** Accessible name for the iframe. Defaults to the address. */
    @property({ attribute: 'frame-title' })
    frameTitle = '';

    /** Iframe sandbox tokens. Leave unset for none. */
    @property()
    sandbox?: string;

    /** Shows the desktop, tablet and phone buttons in the bar. */
    @property({ type: Boolean, reflect: true })
    devices = false;

    /** Width the preview is shown at. */
    @property({ reflect: true })
    device: PkBrowserFrameDevice = 'desktop';

    /** Shows a Refresh button in the bar. It reloads a page from `src` and fires `pk-refresh`. */
    @property({ type: Boolean, reflect: true })
    refreshable = false;

    /** Shows the loading line. Set automatically while a page from `src` loads. */
    @property({ type: Boolean, reflect: true })
    loading = false;

    @property({ attribute: 'desktop-label' })
    desktopLabel = 'Desktop';

    @property({ attribute: 'tablet-label' })
    tabletLabel = 'Tablet';

    @property({ attribute: 'phone-label' })
    phoneLabel = 'Phone';

    @property({ attribute: 'refresh-label' })
    refreshLabel = 'Refresh';

    @property({ attribute: 'open-label' })
    openLabel = 'Open in a new tab';

    @state()
    private frameLoading = false;

    @query('iframe')
    private iframe?: HTMLIFrameElement;

    override willUpdate(changed: Map<string, unknown>): void {
        if (changed.has('src') && this.src) {
            this.frameLoading = true;
        }
    }

    /** Reload the page from `src`. */
    reload(): void {
        if (!this.iframe || !this.src) {
            return;
        }

        this.frameLoading = true;
        // Reassigning src reloads cross-origin frames too, where contentWindow.location can't be touched.
        this.iframe.src = this.src;
    }

    private handleFrameLoad(): void {
        this.frameLoading = false;
        this.dispatchEvent(new Event('load'));
    }

    private handleRefresh(): void {
        this.reload();
        this.dispatchEvent(new Event('pk-refresh', { bubbles: true, composed: true }));
    }

    private renderActions() {
        const hasSlotted = this.hasSlotController.test('actions');

        if (!this.refreshable && !hasSlotted) {
            return nothing;
        }

        return html`
            <div part="actions" class="group actions">
                ${this.refreshable
                    ? html`<button
                        type="button"
                        class="tool"
                        aria-label=${this.refreshLabel}
                        title=${this.refreshLabel}
                        @click=${this.handleRefresh}
                    >${refreshIcon}</button>`
                    : nothing}
                ${hasSlotted ? html`<slot name="actions"></slot>` : nothing}
            </div>
        `;
    }

    private setDevice(device: PkBrowserFrameDevice): void {
        if (device === this.device) {
            return;
        }

        this.device = device;
        this.dispatchEvent(new Event('pk-change', { bubbles: true, composed: true }));
    }

    private renderAddress() {
        if (!this.url && !this.href) {
            return html`<span part="address" class="address"></span>`;
        }

        const text = this.url || this.href;

        if (this.href) {
            return html`
                <a part="address" class="address" href=${this.href} target="_blank" rel="noopener" title=${this.openLabel}>
                    <span class="address-text">${text}</span>${externalIcon}
                    <span class="sr-only">(${this.openLabel})</span>
                </a>
            `;
        }

        return html`<span part="address" class="address"><span class="address-text">${text}</span></span>`;
    }

    private renderDevices() {
        if (!this.devices) {
            return nothing;
        }

        const labels: Record<PkBrowserFrameDevice, string> = {
            desktop: this.desktopLabel,
            tablet: this.tabletLabel,
            phone: this.phoneLabel,
        };

        return html`
            <div part="devices" class="group devices" role="group">
                ${(['desktop', 'tablet', 'phone'] as PkBrowserFrameDevice[]).map((device) => html`
                    <button
                        type="button"
                        class="tool"
                        aria-pressed=${this.device === device ? 'true' : 'false'}
                        aria-label=${labels[device]}
                        title=${labels[device]}
                        @click=${() => this.setDevice(device)}
                    >${deviceIcons[device]}</button>
                `)}
            </div>
        `;
    }

    override render() {
        const busy = this.loading || this.frameLoading;

        return html`
            <div part="base" class="base">
                <div part="bar" class="bar">
                    ${this.dots === 'none'
                        ? nothing
                        : html`<span part="dots" class="dots" aria-hidden="true"><i></i><i></i><i></i></span>`}
                    ${this.renderAddress()}
                    ${this.renderDevices()}
                    ${this.renderActions()}
                    <span part="progress" class="progress" ?data-active=${busy} aria-hidden="true"></span>
                </div>
                <div part="viewport" class="viewport" aria-busy=${busy ? 'true' : 'false'}>
                    <div part="content" class="content">
                        ${this.src
                            ? html`<iframe
                                part="frame"
                                src=${this.src}
                                title=${this.frameTitle || this.url || this.src}
                                sandbox=${this.sandbox ?? nothing}
                                @load=${this.handleFrameLoad}
                            ></iframe>`
                            : html`<slot></slot>`}
                    </div>
                </div>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-browser-frame': PkBrowserFrame;
    }
}
