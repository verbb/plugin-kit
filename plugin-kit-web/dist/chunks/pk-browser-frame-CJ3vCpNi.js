import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { n as query, r as state, t as property } from "./decorators-BkErmuYK.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import { css, html, nothing } from "lit";
//#region src/components/browser-frame/pk-browser-frame.styles.ts
var pkBrowserFrameStyles = css`
    @layer pk-component {
        :host {
            display: block;
            font-family: var(--pk-font-family);
            font-size: var(--pk-font-size-sm);
            font-weight: 400;
            line-height: var(--pk-line-height);
            --pk-browser-frame-height: 32rem;
            --pk-browser-frame-tablet-width: 768px;
            --pk-browser-frame-phone-width: 390px;
            --pk-browser-frame-bar-background: var(--pk-color-gray-100);
            --pk-browser-frame-background: var(--pk-color-white, #fff);
            --pk-browser-frame-radius: var(--pk-radius-lg);
        }

        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }

        .base {
            border-radius: var(--pk-browser-frame-radius);
            overflow: hidden;
            box-shadow: 0 0 0 1px rgba(31, 41, 51, 0.08), 0 2px 8px -2px rgba(31, 41, 51, 0.12);
            background: var(--pk-browser-frame-background);
        }

        .bar {
            position: relative;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            min-height: 2.25rem;
            padding: 0.375rem 0.75rem;
            background: var(--pk-browser-frame-bar-background);
            border-bottom: 1px solid var(--pk-color-gray-150);
            color: var(--pk-color-gray-500);
        }

        .dots {
            display: inline-flex;
            flex: none;
            gap: 0.375rem;
        }

        .dots i {
            width: 0.625rem;
            height: 0.625rem;
            border-radius: 50%;
            background: var(--pk-color-gray-300);
        }

        :host([dots='color']) .dots i:nth-child(1) {
            background: #ff5f57;
        }

        :host([dots='color']) .dots i:nth-child(2) {
            background: #febc2e;
        }

        :host([dots='color']) .dots i:nth-child(3) {
            background: #28c840;
        }

        .address {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
            flex: 1;
            min-width: 0;
            color: inherit;
            text-decoration: none;
        }

        .address-text {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        a.address:hover .address-text {
            text-decoration: underline;
            text-underline-offset: 3px;
            color: var(--pk-color-gray-700);
        }

        a.address:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
            border-radius: var(--pk-radius-sm);
        }

        svg {
            width: 0.875rem;
            height: 0.875rem;
            flex: none;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        /* Device buttons and actions share one look: icon buttons on a grey pill. */
        .group {
            display: inline-flex;
            flex: none;
            align-items: center;
            gap: 1px;
            padding: 1px;
            border-radius: var(--pk-radius-md);
            background: var(--pk-color-gray-150);
        }

        .tool {
            display: inline-grid;
            place-items: center;
            width: 1.75rem;
            height: 1.5rem;
            padding: 0;
            border: 0;
            border-radius: var(--pk-radius-sm);
            background: transparent;
            color: var(--pk-color-gray-500);
            cursor: pointer;
        }

        .tool svg {
            width: 1rem;
            height: 1rem;
        }

        .tool:hover {
            color: var(--pk-color-gray-800);
            background: color-mix(in srgb, var(--pk-color-white, #fff) 60%, transparent);
        }

        .tool[aria-pressed='true'] {
            background: var(--pk-color-white, #fff);
            color: var(--pk-color-gray-800);
            box-shadow: 0 1px 2px rgba(31, 41, 51, 0.12);
        }

        .tool:focus-visible {
            outline: none;
            box-shadow: var(--pk-shadow-focus);
        }

        /* Slotted buttons take the same height and radius as the built-in ones. */
        ::slotted(pk-button) {
            --pk-btn-height: 1.5rem;
            --pk-btn-padding-inline: 0.5rem;
            --pk-btn-radius: var(--pk-radius-sm);
            --pk-btn-icon-size: 1rem;
        }

        .progress {
            position: absolute;
            left: 0;
            bottom: -1px;
            height: 2px;
            width: 0;
            background: var(--pk-color-blue-500);
            opacity: 0;
        }

        .progress[data-active] {
            opacity: 1;
            animation: pk-browser-frame-progress 1.6s ease-out infinite;
        }

        @keyframes pk-browser-frame-progress {
            0% { width: 0; left: 0; }
            60% { width: 70%; left: 10%; }
            100% { width: 0; left: 100%; }
        }

        @media (prefers-reduced-motion: reduce) {
            .progress[data-active] {
                animation: none;
                width: 100%;
                opacity: 0.6;
            }
        }

        .viewport {
            display: flex;
            justify-content: center;
        }

        :host([device='tablet']) .viewport,
        :host([device='phone']) .viewport {
            background: var(--pk-color-gray-100);
            padding: 1rem;
        }

        .content {
            width: 100%;
            min-width: 0;
            background: var(--pk-browser-frame-background);
            transition: max-width 0.2s ease;
        }

        :host([device='tablet']) .content {
            max-width: var(--pk-browser-frame-tablet-width);
            box-shadow: 0 0 0 1px var(--pk-color-gray-200);
        }

        :host([device='phone']) .content {
            max-width: var(--pk-browser-frame-phone-width);
            box-shadow: 0 0 0 1px var(--pk-color-gray-200);
        }

        iframe {
            display: block;
            width: 100%;
            height: var(--pk-browser-frame-height);
            border: 0;
        }
    }
`;
//#endregion
//#region src/components/browser-frame/pk-browser-frame.ts
var deviceIcons = {
	desktop: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4.5" width="18" height="12" rx="1.5"></rect><path d="M9 20h6M12 16.5V20"></path></svg>`,
	tablet: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"></rect><path d="M11 17.5h2"></path></svg>`,
	phone: html`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7.5" y="3" width="9" height="18" rx="2"></rect><path d="M11 17.5h2"></path></svg>`
};
var refreshIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a7.5 7.5 0 10.8 6M19 4v4h-4"></path></svg>`;
var externalIcon = html`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M17 14v5H5V7h5"></path></svg>`;
var PkBrowserFrame = class PkBrowserFrame extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "actions");
		this.url = "";
		this.href = "";
		this.dots = "neutral";
		this.src = "";
		this.frameTitle = "";
		this.devices = false;
		this.device = "desktop";
		this.refreshable = false;
		this.loading = false;
		this.desktopLabel = "Desktop";
		this.tabletLabel = "Tablet";
		this.phoneLabel = "Phone";
		this.refreshLabel = "Refresh";
		this.openLabel = "Open in a new tab";
		this.frameLoading = false;
	}
	static {
		this.styles = pkBrowserFrameStyles;
	}
	willUpdate(changed) {
		if (changed.has("src") && this.src) this.frameLoading = true;
	}
	/** Reload the page from `src`. */
	reload() {
		if (!this.iframe || !this.src) return;
		this.frameLoading = true;
		this.iframe.src = this.src;
	}
	handleFrameLoad() {
		this.frameLoading = false;
		this.dispatchEvent(new Event("load"));
	}
	handleRefresh() {
		this.reload();
		this.dispatchEvent(new Event("pk-refresh", {
			bubbles: true,
			composed: true
		}));
	}
	renderActions() {
		const hasSlotted = this.hasSlotController.test("actions");
		if (!this.refreshable && !hasSlotted) return nothing;
		return html`
            <div part="actions" class="group actions">
                ${this.refreshable ? html`<button
                        type="button"
                        class="tool"
                        aria-label=${this.refreshLabel}
                        title=${this.refreshLabel}
                        @click=${this.handleRefresh}
                    >${refreshIcon}</button>` : nothing}
                ${hasSlotted ? html`<slot name="actions"></slot>` : nothing}
            </div>
        `;
	}
	setDevice(device) {
		if (device === this.device) return;
		this.device = device;
		this.dispatchEvent(new Event("pk-change", {
			bubbles: true,
			composed: true
		}));
	}
	renderAddress() {
		if (!this.url && !this.href) return html`<span part="address" class="address"></span>`;
		const text = this.url || this.href;
		if (this.href) return html`
                <a part="address" class="address" href=${this.href} target="_blank" rel="noopener" title=${this.openLabel}>
                    <span class="address-text">${text}</span>${externalIcon}
                    <span class="sr-only">(${this.openLabel})</span>
                </a>
            `;
		return html`<span part="address" class="address"><span class="address-text">${text}</span></span>`;
	}
	renderDevices() {
		if (!this.devices) return nothing;
		const labels = {
			desktop: this.desktopLabel,
			tablet: this.tabletLabel,
			phone: this.phoneLabel
		};
		return html`
            <div part="devices" class="group devices" role="group">
                ${[
			"desktop",
			"tablet",
			"phone"
		].map((device) => html`
                    <button
                        type="button"
                        class="tool"
                        aria-pressed=${this.device === device ? "true" : "false"}
                        aria-label=${labels[device]}
                        title=${labels[device]}
                        @click=${() => this.setDevice(device)}
                    >${deviceIcons[device]}</button>
                `)}
            </div>
        `;
	}
	render() {
		const busy = this.loading || this.frameLoading;
		return html`
            <div part="base" class="base">
                <div part="bar" class="bar">
                    ${this.dots === "none" ? nothing : html`<span part="dots" class="dots" aria-hidden="true"><i></i><i></i><i></i></span>`}
                    ${this.renderAddress()}
                    ${this.renderDevices()}
                    ${this.renderActions()}
                    <span part="progress" class="progress" ?data-active=${busy} aria-hidden="true"></span>
                </div>
                <div part="viewport" class="viewport" aria-busy=${busy ? "true" : "false"}>
                    <div part="content" class="content">
                        ${this.src ? html`<iframe
                                part="frame"
                                src=${this.src}
                                title=${this.frameTitle || this.url || this.src}
                                sandbox=${this.sandbox ?? nothing}
                                @load=${this.handleFrameLoad}
                            ></iframe>` : html`<slot></slot>`}
                    </div>
                </div>
            </div>
        `;
	}
};
__decorate([property()], PkBrowserFrame.prototype, "url", void 0);
__decorate([property()], PkBrowserFrame.prototype, "href", void 0);
__decorate([property({ reflect: true })], PkBrowserFrame.prototype, "dots", void 0);
__decorate([property()], PkBrowserFrame.prototype, "src", void 0);
__decorate([property({ attribute: "frame-title" })], PkBrowserFrame.prototype, "frameTitle", void 0);
__decorate([property()], PkBrowserFrame.prototype, "sandbox", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkBrowserFrame.prototype, "devices", void 0);
__decorate([property({ reflect: true })], PkBrowserFrame.prototype, "device", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkBrowserFrame.prototype, "refreshable", void 0);
__decorate([property({
	type: Boolean,
	reflect: true
})], PkBrowserFrame.prototype, "loading", void 0);
__decorate([property({ attribute: "desktop-label" })], PkBrowserFrame.prototype, "desktopLabel", void 0);
__decorate([property({ attribute: "tablet-label" })], PkBrowserFrame.prototype, "tabletLabel", void 0);
__decorate([property({ attribute: "phone-label" })], PkBrowserFrame.prototype, "phoneLabel", void 0);
__decorate([property({ attribute: "refresh-label" })], PkBrowserFrame.prototype, "refreshLabel", void 0);
__decorate([property({ attribute: "open-label" })], PkBrowserFrame.prototype, "openLabel", void 0);
__decorate([state()], PkBrowserFrame.prototype, "frameLoading", void 0);
__decorate([query("iframe")], PkBrowserFrame.prototype, "iframe", void 0);
PkBrowserFrame = __decorate([customElement("pk-browser-frame")], PkBrowserFrame);
//#endregion
export { PkBrowserFrame as t };

//# sourceMappingURL=pk-browser-frame-CJ3vCpNi.js.map