import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { t as property } from "./decorators-BkErmuYK.js";
import "./pk-status-CdiRBRyh.js";
import { n as resolveStatusTone, r as statusToneStyles, t as isKnownStatus } from "./status-tones-BSGf7xLe.js";
import { css, html } from "lit";
//#region src/components/status-label/pk-status-label.styles.ts
var pkStatusLabelStyles = css`
    @layer pk-component {
        :host {
            display: inline-flex;
            vertical-align: middle;
            max-width: 100%;
            font-family: var(--pk-font-family, system-ui, sans-serif);
        }
        .base {
            --_text: var(--pk-color-gray-900);
            --_tint: var(
                --pk-status-label-neutral-tint,
                var(--pk-color-gray-500)
            );
            display: inline-flex;
            align-items: start;
            justify-content: center;
            gap: 0.25rem;
            padding: 0.25rem 0.5rem 0.25rem 0.25rem;
            border-radius: 0.6875rem;
            background: var(
                --pk-status-label-background,
                color-mix(in srgb, var(--_tint) 15%, transparent)
            );
            color: var(--pk-status-label-color, var(--_text));
            font-size: 0.6875rem;
            font-weight: 500;
            line-height: 1.1;
            text-transform: uppercase;
            max-width: 100%;
            box-sizing: border-box;
        }
        .label {
            min-width: 0;
            overflow-wrap: anywhere;
        }
        pk-status {
            width: 0.75rem;
            height: 0.75rem;
        }
        ${statusToneStyles}
    }
`;
//#endregion
//#region src/components/status-label/pk-status-label.ts
var PkStatusLabel = class PkStatusLabel extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.status = "gray";
	}
	static {
		this.styles = pkStatusLabelStyles;
	}
	render() {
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
                .status=${known ? this.status : "gray"}
            ></pk-status>
            <span part="label" class="label"><slot>${this.status}</slot></span>
        </span>`;
	}
};
__decorate([property({ reflect: true })], PkStatusLabel.prototype, "status", void 0);
PkStatusLabel = __decorate([customElement("pk-status-label")], PkStatusLabel);
//#endregion
export { PkStatusLabel as t };

//# sourceMappingURL=pk-status-label-D63sDKJ0.js.map