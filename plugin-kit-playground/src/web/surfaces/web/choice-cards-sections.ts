import '@verbb/plugin-kit-web/components/status-label.js';
import '@verbb/plugin-kit-web/components/toggle-group.js';

import type { PlaygroundSectionRendererMap } from '../../../catalog/types.js';

function fill(preview: HTMLElement, markup: string): void {
    const wrap = document.createElement('div');
    wrap.style.display = 'grid';
    wrap.style.gap = '1.5rem';
    wrap.style.maxWidth = '760px';
    wrap.innerHTML = markup;
    preview.append(wrap);
}

function logo(letter: string, colour: string): string {
    return `<span slot="media" style="display:grid;place-items:center;width:34px;height:34px;border-radius:5px;background:${colour};color:#fff;font-weight:700;font-size:13px">${letter}</span>`;
}

function swatch(gradient: string): string {
    return `<span slot="media" style="display:block;height:76px;border-radius:4px;background:${gradient}"></span>`;
}

const ipModeCards = `
    <pk-choice-card value="bypass">
        Allowed IPs skip the password
        <span slot="description">Everyone else sees the login page.</span>
    </pk-choice-card>
    <pk-choice-card value="password">
        Allowed IPs also need the password
        <span slot="description">Everyone else gets a 404.</span>
    </pk-choice-card>
    <pk-choice-card value="only">
        Only allowed IPs
        <span slot="description">No password at all. Everyone else gets a 404.</span>
    </pk-choice-card>
`;

const protectCards = `
    <pk-choice-card value="off">
        Off
        <span slot="description">Craft's login page is open to everyone.</span>
    </pk-choice-card>
    <pk-choice-card value="password">
        Password prompt
        <span slot="description">Visitors enter the site password first.</span>
    </pk-choice-card>
    <pk-choice-card value="allowedIpsOnly">
        Allowed IPs only
        <span slot="description">Everyone else gets a 404, signed-in users included.</span>
    </pk-choice-card>
`;

/** Web component previews — one function per section id from choiceCardsPlaygroundSpec. */
export const choiceCardsWebSectionRenderers: PlaygroundSectionRendererMap = {
    stacked(preview) {
        fill(preview, `
            <pk-choice-cards label="IP Mode" instructions="How Allow IPs combine with the password on protected pages." name="ipMode" value="bypass">
                ${ipModeCards}
            </pk-choice-cards>
        `);
    },

    row(preview) {
        fill(preview, `
            <pk-choice-cards label="Protect Control Panel" name="cpProtectionMode" value="password" columns="3">
                ${protectCards}
            </pk-choice-cards>
            <pk-choice-cards label="Indicator at the end" name="cpProtectionModeEnd" value="off" columns="3" indicator="end">
                ${protectCards}
            </pk-choice-cards>
        `);
    },

    joined(preview) {
        fill(preview, `
            <pk-choice-cards label="IP Mode" name="ipModeJoined" value="password" joined>
                ${ipModeCards}
            </pk-choice-cards>
            <pk-choice-cards label="Protect Control Panel" name="cpProtectionModeJoined" value="off" columns="3" joined>
                ${protectCards}
            </pk-choice-cards>
        `);
    },

    mediaAndBadges(preview) {
        fill(preview, `
            <pk-choice-cards label="Search Provider" name="provider" value="algolia" columns="auto" indicator="none" style="--pk-choice-cards-min-width: 220px">
                <pk-choice-card value="craft">
                    ${logo('C', '#e12d39')}
                    Craft search
                    <span slot="description">Uses Craft's own search index. Nothing to set up.</span>
                </pk-choice-card>
                <pk-choice-card value="algolia">
                    ${logo('A', '#3b5bdb')}
                    Algolia
                    <pk-status-label slot="badge" status="green">In use</pk-status-label>
                    <span slot="description">Hosted search with typo tolerance and analytics.</span>
                </pk-choice-card>
                <pk-choice-card value="meilisearch">
                    ${logo('M', '#ff5caa')}
                    Meilisearch
                    <pk-status-label slot="badge" status="blue">Recommended</pk-status-label>
                    <span slot="description">Open source, self-hosted or cloud.</span>
                </pk-choice-card>
                <pk-choice-card value="typesense" disabled disabled-reason="Needs PHP 8.3 or later.">
                    ${logo('T', '#0c7c59')}
                    Typesense
                    <span slot="description">Open source, needs an API key and host.</span>
                </pk-choice-card>
            </pk-choice-cards>
        `);
    },

    compact(preview) {
        fill(preview, `
            <pk-choice-cards label="Keep History For" name="retention" value="1y" columns="auto" size="sm">
                <pk-choice-card value="90d">90 days<span slot="description">Busy sites</span></pk-choice-card>
                <pk-choice-card value="6m">6 months</pk-choice-card>
                <pk-choice-card value="1y">1 year<span slot="description">Default</span></pk-choice-card>
                <pk-choice-card value="2y">2 years</pk-choice-card>
                <pk-choice-card value="forever">Forever</pk-choice-card>
                <pk-choice-card value="custom">Custom</pk-choice-card>
            </pk-choice-cards>
        `);
    },

    multiple(preview) {
        fill(preview, `
            <pk-choice-cards label="Finishes" instructions="Choose any that apply." name="finishes[]" value='["oak","walnut"]' columns="auto" multiple indicator="end">
                <pk-choice-card value="oak" media-position="top">
                    ${swatch('linear-gradient(135deg,#d9b88a,#c49a64)')}
                    Oak
                    <span slot="description">Light, open grain.</span>
                </pk-choice-card>
                <pk-choice-card value="walnut" media-position="top">
                    ${swatch('linear-gradient(135deg,#7a5536,#5a3c25)')}
                    Walnut
                    <span slot="description">Dark and even.</span>
                </pk-choice-card>
                <pk-choice-card value="ash" media-position="top">
                    ${swatch('linear-gradient(135deg,#eadfca,#d8c7a6)')}
                    Ash
                    <span slot="description">Pale with a strong figure.</span>
                </pk-choice-card>
                <pk-choice-card value="black" media-position="top">
                    ${swatch('linear-gradient(135deg,#3b3b3b,#1d1d1d)')}
                    Black stain
                    <span slot="description">Oak, stained through.</span>
                </pk-choice-card>
            </pk-choice-cards>
        `);
    },

    states(preview) {
        fill(preview, `
            <pk-choice-cards label="Invalid" name="invalidExample" columns="3" invalid required>
                ${protectCards}
            </pk-choice-cards>
            <pk-choice-cards label="Disabled" name="disabledExample" value="password" columns="3" disabled>
                ${protectCards}
            </pk-choice-cards>
        `);
    },
};
