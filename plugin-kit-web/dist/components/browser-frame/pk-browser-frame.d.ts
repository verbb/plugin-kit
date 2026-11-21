import { PkElement } from '../../base/pk-element.js';
export type PkBrowserFrameDots = 'neutral' | 'color' | 'none';
export type PkBrowserFrameDevice = 'desktop' | 'tablet' | 'phone';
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
export declare class PkBrowserFrame extends PkElement {
    static styles: import('lit').CSSResult;
    private readonly hasSlotController;
    /** Address shown in the bar. */
    url: string;
    /** Makes the address a link that opens in a new tab. */
    href: string;
    /** `neutral` grey dots, `color` red, amber and green dots, or `none`. */
    dots: PkBrowserFrameDots;
    /** Page to load in an iframe instead of the slotted content. */
    src: string;
    /** Accessible name for the iframe. Defaults to the address. */
    frameTitle: string;
    /** Iframe sandbox tokens. Leave unset for none. */
    sandbox?: string;
    /** Shows the desktop, tablet and phone buttons in the bar. */
    devices: boolean;
    /** Width the preview is shown at. */
    device: PkBrowserFrameDevice;
    /** Shows a Refresh button in the bar. It reloads a page from `src` and fires `pk-refresh`. */
    refreshable: boolean;
    /** Shows the loading line. Set automatically while a page from `src` loads. */
    loading: boolean;
    desktopLabel: string;
    tabletLabel: string;
    phoneLabel: string;
    refreshLabel: string;
    openLabel: string;
    private frameLoading;
    private iframe?;
    willUpdate(changed: Map<string, unknown>): void;
    /** Reload the page from `src`. */
    reload(): void;
    private handleFrameLoad;
    private handleRefresh;
    private renderActions;
    private setDevice;
    private renderAddress;
    private renderDevices;
    render(): import('lit-html').TemplateResult<1>;
}
declare global {
    interface HTMLElementTagNameMap {
        'pk-browser-frame': PkBrowserFrame;
    }
}
//# sourceMappingURL=pk-browser-frame.d.ts.map