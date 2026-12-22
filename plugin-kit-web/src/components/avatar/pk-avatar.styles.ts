import { css, unsafeCSS } from 'lit';
import { avatarColors, avatarSizes, avatarStyles, defaultAvatarSize } from './avatar-design.js';

const sizeStyles = Object.entries(avatarSizes)
    .map(([size, { fontSize, iconSize }]) => {
        const selector = Number(size) === defaultAvatarSize ? ':host' : `:host([size='${size}'])`;

        return `${selector} { --_size: ${size}px; --_font-size: ${fontSize}px; --_icon-size: ${iconSize}px; }`;
    })
    .join('\n');

const colorStyles = avatarColors
    .map((color, index) => `.base[data-color='${index}'] { background: ${color}; }`)
    .join('\n');

export const pkAvatarStyles = css`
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
