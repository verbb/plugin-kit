import {
    arrow,
    autoUpdate,
    computePosition,
    flip,
    getOverflowAncestors,
    offset,
    platform,
    shift,
    size,
    type Placement,
} from '@floating-ui/dom';
import { offsetParent } from 'composed-offset-position';
import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { customElement, property, query } from '../../decorators.js';
import type { PropertyValues } from 'lit';

import { PkElement } from '../../base/pk-element.js';
import { resolveElementById } from '../../internal/resolve-element-by-id.js';
import { PkRepositionEvent } from '../../events/pk-reposition.js';
import { computePopupTransformOrigin } from '../../utils/popup-placement-animation.js';
import { SUPPORTS_POPOVER } from '../../utils/supports-popover.js';
import { pkPopupStyles } from './pk-popup.styles.js';

export type PkPopupPlacement = Placement;

export type PkPopupVirtualElement = {
    getBoundingClientRect: () => DOMRect;
    contextElement?: Element;
};

function isVirtualElement(value: unknown): value is PkPopupVirtualElement {
    return (
        value !== null
        && typeof value === 'object'
        && 'getBoundingClientRect' in value
    );
}

function resolvePositionStrategy(
    positionMethod: 'fixed' | 'absolute' | undefined,
): 'fixed' | 'absolute' {
    if (positionMethod) {
        return positionMethod;
    }

    // Top-layer popovers use absolute coords; legacy fallback uses fixed viewport coords.
    return SUPPORTS_POPOVER ? 'absolute' : 'fixed';
}

function resolveScrollBoundary(
    anchorElement: Element | PkPopupVirtualElement,
    boundary: 'viewport' | 'scroll',
): Element[] | undefined {
    if (!SUPPORTS_POPOVER || isVirtualElement(anchorElement) || boundary !== 'scroll') {
        return undefined;
    }

    // Popover content leaves the anchor's overflow chain — pass ancestor bounds explicitly.
    return getOverflowAncestors(anchorElement).filter((node): node is Element => node instanceof Element);
}

/**
 * Anchors floating content to a reference element —  popup pattern with pk naming.
 * When the Popover API is available, content stays in the component tree and is promoted to
 * the top layer via `popover="manual"` + `showPopover()` (no DOM reparenting).
 *
 * @event pk-reposition - Emitted when the popup is repositioned.
 *
 * @slot - Popup content.
 * @slot anchor - Anchor element when it lives inside the popup host.
 *
 * @csspart popup - Floating container.
 * @csspart arrow - Arrow element.
 * @csspart hover-bridge - Invisible bridge between anchor and popup.
 */
@customElement('pk-popup')
export class PkPopup extends PkElement {
    static override styles = pkPopupStyles;

    /** Element id, DOM reference, or virtual element to anchor against. */
    @property()
    anchor: Element | string | PkPopupVirtualElement = '';

    /** When true, positioning runs and the popup is shown. */
    @property({ type: Boolean, reflect: true })
    active = false;

    /**
     * Floating UI positioning strategy.
     * Defaults to `absolute` when the Popover API is supported, otherwise `fixed`.
     */
    @property({ attribute: 'position-method' })
    positionMethod?: 'fixed' | 'absolute';

    /** Bounding box for flip/shift collision — `scroll` uses overflow ancestors when popover is active. */
    @property({ reflect: true })
    boundary: 'viewport' | 'scroll' = 'viewport';

    @property({ reflect: true })
    placement: PkPopupPlacement = 'bottom-start';

    @property({ type: Number })
    distance = 4;

    @property({ type: Number })
    skidding = 0;

    @property({ type: Boolean })
    flip = true;

    @property({ attribute: 'flip-fallback-placements' })
    flipFallbackPlacements = '';

    @property({ attribute: 'flip-fallback-strategy' })
    flipFallbackStrategy: 'best-fit' | 'initial' = 'best-fit';

    @property({ attribute: 'flip-padding', type: Number })
    flipPadding = 8;

    @property({ type: Boolean })
    shift = true;

    @property({ attribute: 'shift-padding', type: Number })
    shiftPadding = 8;

    @property({ type: Boolean })
    arrow = false;

    @property({ attribute: 'arrow-placement' })
    arrowPlacement: 'start' | 'end' | 'center' | 'anchor' = 'anchor';

    @property({ attribute: 'arrow-padding', type: Number })
    arrowPadding = 10;

    @property()
    sync?: 'width' | 'height' | 'both';

    /** Constrain the popup to the available collision boundary on the selected axes. */
    @property({ attribute: 'auto-size' })
    autoSize?: 'horizontal' | 'vertical' | 'both';

    /** Space retained between an auto-sized popup and its collision boundary. */
    @property({ attribute: 'auto-size-padding', type: Number })
    autoSizePadding = 8;

    /** When false, the popup is positioned once and not tracked on scroll/resize. */
    @property({ attribute: 'anchor-tracking', type: Boolean })
    anchorTracking = true;

    @property({ attribute: 'hover-bridge', type: Boolean })
    hoverBridge = false;

    @query('.popup')
    private popupElement?: HTMLElement;

    @query('.arrow')
    private arrowElement?: HTMLElement;

    private anchorElement: Element | PkPopupVirtualElement | null = null;
    private cleanup?: () => void;
    private trackingFrame?: number;
    /** True while waiting for layout-stable coords before first paint. */
    private settlingInitialPosition = false;
    private settleGeneration = 0;
    private positionedHeight = 0;

    override disconnectedCallback(): void {
        void this.stop();
        super.disconnectedCallback();
    }

    override updated(changed: PropertyValues): void {
        super.updated(changed);

        if (changed.has('active')) {
            if (this.active) {
                this.resolveAnchor();
                this.start();
            } else {
                this.stop();
            }
        }

        if (changed.has('anchor')) {
            void this.handleAnchorChange();
        }

        if (this.active && !changed.has('active')) {
            this.reposition();
        }
    }

    /** Forces the popup to recalculate and reposition itself. */
    reposition(): void {
        if (this.settlingInitialPosition) {
            return;
        }

        void this.repositionAsync();
    }

    /**
     * Runs Floating UI once and applies coords. Does not reveal an unpositioned
     * popup — `settleInitialPosition()` owns the first paint.
     */
    private async repositionAsync(emitEvent = true): Promise<boolean> {
        const floatingElement = this.popupElement;
        const arrowTarget = this.arrow ? this.arrowElement : null;

        if (!this.active || !this.anchorElement || !floatingElement) {
            return false;
        }

        // Measure changed content without its last limit, or it stays on a side that only suited its old size.
        if (floatingElement.offsetHeight !== this.positionedHeight) {
            floatingElement.style.removeProperty('--pk-popup-available-height');
        }

        const scrollBoundary = resolveScrollBoundary(this.anchorElement, this.boundary);

        const middleware = [
            offset({ mainAxis: this.distance, crossAxis: this.skidding }),
        ];

        if (this.sync) {
            middleware.push(
                size({
                    apply: ({ rects }) => {
                        const syncWidth = this.sync === 'width' || this.sync === 'both';
                        const syncHeight = this.sync === 'height' || this.sync === 'both';
                        floatingElement.style.width = syncWidth ? `${rects.reference.width}px` : '';
                        floatingElement.style.height = syncHeight ? `${rects.reference.height}px` : '';
                    },
                }),
            );
        } else {
            floatingElement.style.width = '';
            floatingElement.style.height = '';
        }

        if (this.flip) {
            middleware.push(
                flip({
                    boundary: scrollBoundary,
                    fallbackPlacements: this.flipFallbackPlacements
                        ? this.flipFallbackPlacements.split(' ').map((value) => value.trim()).filter(Boolean) as Placement[]
                        : undefined,
                    fallbackStrategy: this.flipFallbackStrategy === 'best-fit' ? 'bestFit' : 'initialPlacement',
                    padding: this.flipPadding,
                }),
            );
        }

        if (this.shift) {
            middleware.push(
                shift({
                    boundary: scrollBoundary,
                    padding: this.shiftPadding,
                }),
            );
        }

        if (this.autoSize) {
            middleware.push(
                size({
                    boundary: scrollBoundary,
                    padding: this.autoSizePadding,
                    apply: ({ availableHeight, availableWidth }) => {
                        const constrainWidth = this.autoSize === 'horizontal' || this.autoSize === 'both';
                        const constrainHeight = this.autoSize === 'vertical' || this.autoSize === 'both';

                        if (constrainWidth) {
                            floatingElement.style.setProperty(
                                '--pk-popup-available-width',
                                `${Math.max(0, Math.floor(availableWidth))}px`,
                            );
                        } else {
                            floatingElement.style.removeProperty('--pk-popup-available-width');
                        }

                        if (constrainHeight) {
                            floatingElement.style.setProperty(
                                '--pk-popup-available-height',
                                `${Math.max(0, Math.floor(availableHeight))}px`,
                            );
                        } else {
                            floatingElement.style.removeProperty('--pk-popup-available-height');
                        }
                    },
                }),
            );
        } else {
            floatingElement.style.removeProperty('--pk-popup-available-width');
            floatingElement.style.removeProperty('--pk-popup-available-height');
        }

        if (this.arrow && arrowTarget) {
            middleware.push(
                arrow({
                    element: arrowTarget,
                    padding: this.arrowPadding,
                }),
            );
        }

        const strategy = resolvePositionStrategy(this.positionMethod);
        const useFixedFallback = strategy === 'fixed';

        floatingElement.classList.toggle('popup-fixed', useFixedFallback);

        const getOffsetParentFn = SUPPORTS_POPOVER
            ? (element: Element) => platform.getOffsetParent(element, offsetParent)
            : platform.getOffsetParent;

        const { x, y, middlewareData, placement } = await computePosition(this.anchorElement, floatingElement, {
            placement: this.placement,
            middleware,
            strategy,
            platform: {
                ...platform,
                getOffsetParent: getOffsetParentFn,
            },
        });

        if (!this.active || !floatingElement.isConnected) {
            return false;
        }

        const staticSide = { top: 'bottom', right: 'left', bottom: 'top', left: 'right' }[
            placement.split('-')[0] as 'top' | 'right' | 'bottom' | 'left'
        ]!;

        this.setAttribute('data-current-placement', placement);

        Object.assign(floatingElement.style, {
            left: `${x}px`,
            top: `${y}px`,
            ...(useFixedFallback ? { position: 'fixed' } : { position: '' }),
        });

        this.positionedHeight = floatingElement.offsetHeight;

        if (this.anchorElement) {
            // Use viewport rects for both sides — computePosition x/y can be offset-parent
            // relative, and mixing that with getBoundingClientRect shifts transform-origin
            // sideways (menu appears to slide in from the right).
            const referenceRect = this.anchorElement.getBoundingClientRect();
            const floatingRect = floatingElement.getBoundingClientRect();

            floatingElement.style.setProperty('--pk-anchor-width', `${referenceRect.width}px`);
            floatingElement.style.setProperty('--pk-anchor-height', `${referenceRect.height}px`);

            const transformOrigin = computePopupTransformOrigin(
                placement,
                referenceRect,
                floatingRect,
                this.distance,
                middlewareData.shift,
            );

            floatingElement.style.setProperty('--pk-transform-origin', transformOrigin);
        }

        if (this.arrow && arrowTarget) {
            const arrowX = middlewareData.arrow?.x;
            const arrowY = middlewareData.arrow?.y;
            let top = '';
            let right = '';
            let bottom = '';
            let left = '';

            if (this.arrowPlacement === 'start') {
                const value = typeof arrowX === 'number' ? `${this.arrowPadding}px` : '';
                top = typeof arrowY === 'number' ? `${this.arrowPadding}px` : '';
                left = value;
            } else if (this.arrowPlacement === 'end') {
                right = typeof arrowX === 'number' ? `${this.arrowPadding}px` : '';
                bottom = typeof arrowY === 'number' ? `${this.arrowPadding}px` : '';
            } else if (this.arrowPlacement === 'center') {
                left = typeof arrowX === 'number' ? '50%' : '';
                top = typeof arrowY === 'number' ? '50%' : '';
            } else {
                left = typeof arrowX === 'number' ? `${arrowX}px` : '';
                top = typeof arrowY === 'number' ? `${arrowY}px` : '';
            }

            Object.assign(arrowTarget.style, {
                top,
                right,
                bottom,
                left,
                transform: '',
                [staticSide]: 'calc(-1 * var(--pk-popup-arrow-size, 6px) / 2)',
            });
        }

        requestAnimationFrame(() => this.updateHoverBridge());

        if (emitEvent) {
            this.dispatchEvent(new PkRepositionEvent());
        }

        return true;
    }

    private frames(count: number): Promise<void> {
        return new Promise((resolve) => {
            const step = (remaining: number): void => {
                if (remaining <= 0) {
                    resolve();
                    return;
                }

                requestAnimationFrame(() => step(remaining - 1));
            };

            step(count);
        });
    }

    /**
     * Hide → layout → measure → confirm flip → reveal.
     * A single computePosition often runs before slotted content has height, so flip
     * picks the preferred side; autoUpdate then jumps — that was the visible flash.
     */
    private async settleInitialPosition(): Promise<void> {
        const generation = ++this.settleGeneration;
        const floatingElement = this.popupElement;

        if (!floatingElement) {
            this.settlingInitialPosition = false;
            return;
        }

        // Two frames: display:none→block + slotted panel unhide need a layout pass.
        await this.frames(2);

        if (!this.active || generation !== this.settleGeneration) {
            return;
        }

        // Quiet passes — consumers waiting on pk-reposition should see the settled place.
        await this.repositionAsync(false);

        // Confirm after the first coords are applied (size middleware / content height).
        void floatingElement.offsetHeight;
        await this.frames(1);

        if (!this.active || generation !== this.settleGeneration) {
            return;
        }

        await this.repositionAsync(false);

        if (!this.active || generation !== this.settleGeneration) {
            return;
        }

        floatingElement.classList.add('positioned');
        this.settlingInitialPosition = false;
        requestAnimationFrame(() => this.updateHoverBridge());
        this.dispatchEvent(new PkRepositionEvent());
    }

    private resolveAnchor(): void {
        if (typeof this.anchor === 'string' && this.anchor) {
            this.anchorElement = resolveElementById(this, this.anchor);
            return;
        }

        if (this.anchor instanceof Element || isVirtualElement(this.anchor)) {
            this.anchorElement = this.anchor;
            return;
        }

        let slotted = this.querySelector('[slot="anchor"]');

        if (slotted instanceof HTMLSlotElement) {
            slotted = slotted.assignedElements({ flatten: true })[0] ?? null;
        }

        this.anchorElement = slotted;
    }

    private async handleAnchorChange(): Promise<void> {
        await this.stop();
        this.resolveAnchor();

        if (this.anchorElement && this.active) {
            this.start();
        }
    }

    /** When false, skip popover top layer (e.g. menu/select use fixed coords to simplify modal handoff). */
    private usesPopoverTopLayer(): boolean {
        return SUPPORTS_POPOVER && this.positionMethod !== 'fixed';
    }

    /** `stop()` — sync hidePopover + cleanup autoUpdate. */
    stop(): Promise<void> {
        return new Promise((resolve) => {
            const popup = this.popupElement;
            if (this.trackingFrame !== undefined) cancelAnimationFrame(this.trackingFrame);
            this.trackingFrame = undefined;
            this.settleGeneration += 1;
            this.settlingInitialPosition = false;
            this.positionedHeight = 0;
            popup?.classList.remove('positioned');

            if (this.usesPopoverTopLayer()) {
                popup?.hidePopover?.();
            }

            if (this.cleanup) {
                this.cleanup();
                this.cleanup = undefined;
                popup?.style.removeProperty('--pk-transform-origin');
                requestAnimationFrame(() => resolve());
            } else {
                resolve();
            }

            // Always clear — even when autoUpdate never started — so the next open
            // cannot short-circuit waitForPopupReposition on a stale placement.
            this.removeAttribute('data-current-placement');
        });
    }

    /** @deprecated Prefer `stop()` — kept for select/combobox handoff call sites. */
    releasePositioning(): void {
        if (this.cleanup) {
            this.cleanup();
            this.cleanup = undefined;
        }
    }

    /** @deprecated Prefer `stop()`. */
    async awaitHidden(): Promise<void> {
        await this.stop();
    }

    private start(): void {
        if (!this.anchorElement || !this.active || !this.isConnected || !this.popupElement) {
            return;
        }

        // Stay invisible until settleInitialPosition confirms flip with real content size.
        this.popupElement.classList.remove('positioned');
        this.settlingInitialPosition = true;

        if (this.usesPopoverTopLayer()) {
            this.popupElement.showPopover?.();
        }

        if (this.anchorTracking) {
            this.cleanup = autoUpdate(this.anchorElement, this.popupElement, () => {
                // Ignore the sync autoUpdate kick during settle — it races layout.
                if (this.settlingInitialPosition) {
                    return;
                }

                // Positioning can resize a constrained popup. Leave the observer's
                // delivery cycle before measuring again to avoid resize feedback.
                if (this.trackingFrame !== undefined) cancelAnimationFrame(this.trackingFrame);
                this.trackingFrame = requestAnimationFrame(() => {
                    this.trackingFrame = undefined;
                    this.reposition();
                });
            });
        }

        void this.settleInitialPosition();
    }

    /** Slotted popup content root (e.g. `.panel`) —  keeps content in-tree. */
    getContentElement(): HTMLElement | null {
        const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot:not([name])');
        const assigned = slot?.assignedElements({ flatten: true }) ?? [];
        const slotted = assigned.find((node): node is HTMLElement => node instanceof HTMLElement);

        if (slotted) {
            return slotted;
        }

        for (const node of this.childNodes) {
            if (node instanceof HTMLElement && node.getAttribute('slot') !== 'anchor') {
                return node;
            }
        }

        return null;
    }

    private updateHoverBridge(): void {
        const floatingElement = this.popupElement;

        if (!this.hoverBridge || !this.anchorElement || !floatingElement) {
            return;
        }

        const anchorRect = this.anchorElement.getBoundingClientRect();
        const popupRect = floatingElement.getBoundingClientRect();
        const isVertical = this.placement.includes('top') || this.placement.includes('bottom');

        let topLeftX = 0;
        let topLeftY = 0;
        let topRightX = 0;
        let topRightY = 0;
        let bottomLeftX = 0;
        let bottomLeftY = 0;
        let bottomRightX = 0;
        let bottomRightY = 0;

        if (isVertical) {
            if (anchorRect.top < popupRect.top) {
                topLeftX = anchorRect.left;
                topLeftY = anchorRect.bottom;
                topRightX = anchorRect.right;
                topRightY = anchorRect.bottom;
                bottomLeftX = popupRect.left;
                bottomLeftY = popupRect.top;
                bottomRightX = popupRect.right;
                bottomRightY = popupRect.top;
            } else {
                topLeftX = popupRect.left;
                topLeftY = popupRect.bottom;
                topRightX = popupRect.right;
                topRightY = popupRect.bottom;
                bottomLeftX = anchorRect.left;
                bottomLeftY = anchorRect.top;
                bottomRightX = anchorRect.right;
                bottomRightY = anchorRect.top;
            }
        } else if (anchorRect.left < popupRect.left) {
            topLeftX = anchorRect.right;
            topLeftY = anchorRect.top;
            topRightX = popupRect.left;
            topRightY = popupRect.top;
            bottomLeftX = anchorRect.right;
            bottomLeftY = anchorRect.bottom;
            bottomRightX = popupRect.left;
            bottomRightY = popupRect.bottom;
        } else {
            topLeftX = popupRect.right;
            topLeftY = popupRect.top;
            topRightX = anchorRect.left;
            topRightY = anchorRect.top;
            bottomLeftX = popupRect.right;
            bottomLeftY = popupRect.bottom;
            bottomRightX = anchorRect.left;
            bottomRightY = anchorRect.bottom;
        }

        this.style.setProperty('--pk-hover-bridge-top-left-x', `${topLeftX}px`);
        this.style.setProperty('--pk-hover-bridge-top-left-y', `${topLeftY}px`);
        this.style.setProperty('--pk-hover-bridge-top-right-x', `${topRightX}px`);
        this.style.setProperty('--pk-hover-bridge-top-right-y', `${topRightY}px`);
        this.style.setProperty('--pk-hover-bridge-bottom-left-x', `${bottomLeftX}px`);
        this.style.setProperty('--pk-hover-bridge-bottom-left-y', `${bottomLeftY}px`);
        this.style.setProperty('--pk-hover-bridge-bottom-right-x', `${bottomRightX}px`);
        this.style.setProperty('--pk-hover-bridge-bottom-right-y', `${bottomRightY}px`);
    }

    override render() {
        const useFixedFallback = !SUPPORTS_POPOVER || this.positionMethod === 'fixed';
        const usePopoverTopLayer = this.usesPopoverTopLayer();

        return html`
            <slot name="anchor" @slotchange=${() => { void this.handleAnchorChange(); }}></slot>
            ${this.hoverBridge ? html`
                <div
                    part="hover-bridge"
                    class=${classMap({
                        'hover-bridge': true,
                        'hover-bridge-visible': this.active,
                    })}
                    aria-hidden="true"
                ></div>
            ` : nothing}
            <div
                popover=${usePopoverTopLayer ? 'manual' : nothing}
                part="popup"
                class=${classMap({
                    popup: true,
                    active: this.active,
                    'popup-fixed': useFixedFallback,
                })}
            >
                ${this.arrow ? html`<div part="arrow" class="arrow"></div>` : nothing}
                <slot></slot>
            </div>
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        'pk-popup': PkPopup;
    }
}
