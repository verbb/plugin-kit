import { i as customElement, n as PkElement, t as __decorate } from "./decorate-Br_PE9pq.js";
import { r as state, t as property } from "./decorators-BkErmuYK.js";
import { t as HasSlotController } from "./has-slot-DJv86HKx.js";
import "../components/icon/pk-icon.js";
import { css, html, nothing, unsafeCSS } from "lit";
//#region src/components/avatar/avatar-design.ts
/**
* The avatar's colours and sizes. Verbb Base generates its server-rendered avatar from the published copy of this
* design (`avatars/avatar.json`), so a person looks the same in a data table as in a Twig template.
*/
/** Sizes in pixels, with the text and icon size each one uses. */
var avatarSizes = {
	20: {
		fontSize: 9,
		iconSize: 12
	},
	24: {
		fontSize: 10,
		iconSize: 14
	},
	32: {
		fontSize: 12,
		iconSize: 16
	},
	48: {
		fontSize: 17,
		iconSize: 24
	}
};
var defaultAvatarSize = 32;
/**
* Colours for people with an account, picked by user ID. White text needs a contrast of 4.5:1 on each. Changing
* their order or number changes everyone's colour.
*/
var avatarColors = [
	"#3b6ea5",
	"#8a5a2b",
	"#2f7d4f",
	"#8a3f7d",
	"#b0532a",
	"#237a7a",
	"#5a4fa3",
	"#6b7a2a"
];
/** Colours for the styles that don't depend on who the person is. */
var avatarStyles = {
	filled: { color: "#fff" },
	outlined: {
		color: "hsl(209, 14%, 37%)",
		background: "#fff",
		border: "hsl(211, 13%, 65%)"
	},
	icon: {
		color: "hsl(209, 14%, 37%)",
		background: "hsl(212, 30%, 85%)"
	}
};
/** Which of `avatarColors` a user has, or null when it isn't a user ID. */
function avatarColorIndex(userId) {
	return typeof userId === "number" && Number.isInteger(userId) && userId > 0 ? userId % avatarColors.length : null;
}
/** The first letters of a name's first two words, in uppercase, or “?” when there's no name. */
function avatarInitials(name) {
	return (name ?? "").trim().split(/\s+/).filter(Boolean).slice(0, 2).map((word) => ([...word][0] ?? "").toUpperCase()).join("") || "?";
}
//#endregion
//#region src/components/avatar/pk-avatar.styles.ts
var sizeStyles = Object.entries(avatarSizes).map(([size, { fontSize, iconSize }]) => {
	return `${Number(size) === 32 ? ":host" : `:host([size='${size}'])`} { --_size: ${size}px; --_font-size: ${fontSize}px; --_icon-size: ${iconSize}px; }`;
}).join("\n");
var colorStyles = avatarColors.map((color, index) => `.base[data-color='${index}'] { background: ${color}; }`).join("\n");
var pkAvatarStyles = css`
    @layer pk-component {
        ${unsafeCSS(sizeStyles)}

        :host {
            display: inline-flex;
            flex: none;
            width: var(--_size);
            height: var(--_size);
            vertical-align: middle;
        }

        .base {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            overflow: hidden;
            border-radius: 50%;
            font-family: var(--pk-font-family, system-ui, sans-serif);
            font-size: var(--_font-size);
            font-style: normal;
            font-weight: 600;
            line-height: 1;
            letter-spacing: 0.02em;
            white-space: nowrap;
            text-decoration: none;
            text-transform: none;
            user-select: none;
        }

        .base[data-style='filled'] {
            color: ${unsafeCSS(avatarStyles.filled.color)};
        }

        .base[data-style='outlined'] {
            color: ${unsafeCSS(avatarStyles.outlined.color)};
            background: ${unsafeCSS(avatarStyles.outlined.background)};
            box-shadow: inset 0 0 0 1px ${unsafeCSS(avatarStyles.outlined.border)};
        }

        .base[data-style='icon'] {
            color: ${unsafeCSS(avatarStyles.icon.color)};
            background: ${unsafeCSS(avatarStyles.icon.background)};
        }

        ${unsafeCSS(colorStyles)}

        img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        pk-icon,
        ::slotted(*) {
            width: var(--_icon-size);
            height: var(--_icon-size);
            font-size: var(--_icon-size);
        }

        /* High contrast modes drop the background and shadow, which would leave the initials without a shape. */
        @media (forced-colors: active) {
            .base:not([data-style='photo']) {
                border: 1px solid CanvasText;
            }
        }
    }
`;
//#endregion
//#region src/components/avatar/pk-avatar.ts
var PkAvatar = class PkAvatar extends PkElement {
	constructor(..._args) {
		super(..._args);
		this.hasSlotController = new HasSlotController(this, "icon");
		this.fullName = "";
		this.initials = "";
		this.userId = null;
		this.photo = "";
		this.icon = "";
		this.size = 32;
		this.photoFailed = false;
		this.handlePhotoError = () => {
			this.photoFailed = true;
		};
	}
	static {
		this.shadowRootOptions = {
			mode: "open",
			delegatesFocus: false
		};
	}
	static {
		this.styles = pkAvatarStyles;
	}
	willUpdate(changed) {
		if (changed.has("photo")) this.photoFailed = false;
	}
	render() {
		const hasIcon = Boolean(this.icon) || this.hasSlotController.test("icon");
		const icon = html`<slot name="icon">${this.icon ? html`<pk-icon .icon=${this.icon}></pk-icon>` : nothing}</slot>`;
		if (hasIcon) return html`<span part="base" class="base" data-style="icon" aria-hidden="true">${icon}</span>`;
		if (this.photo && !this.photoFailed) return html`<span part="base" class="base" data-style="photo" aria-hidden="true">
                <img part="photo" src=${this.photo} alt="" @error=${this.handlePhotoError} />${icon}
            </span>`;
		const color = avatarColorIndex(this.userId);
		return html`<span
            part="base"
            class="base"
            data-style=${color === null ? "outlined" : "filled"}
            data-color=${color ?? nothing}
            aria-hidden="true"
        >${this.initials || avatarInitials(this.fullName)}${icon}</span>`;
	}
};
__decorate([property({ attribute: "full-name" })], PkAvatar.prototype, "fullName", void 0);
__decorate([property()], PkAvatar.prototype, "initials", void 0);
__decorate([property({
	type: Number,
	attribute: "user-id"
})], PkAvatar.prototype, "userId", void 0);
__decorate([property()], PkAvatar.prototype, "photo", void 0);
__decorate([property()], PkAvatar.prototype, "icon", void 0);
__decorate([property({
	type: Number,
	reflect: true
})], PkAvatar.prototype, "size", void 0);
__decorate([state()], PkAvatar.prototype, "photoFailed", void 0);
PkAvatar = __decorate([customElement("pk-avatar")], PkAvatar);
//#endregion
export { avatarSizes as a, avatarInitials as i, avatarColorIndex as n, avatarStyles as o, avatarColors as r, defaultAvatarSize as s, PkAvatar as t };

//# sourceMappingURL=pk-avatar-Dn4xQ9ru.js.map