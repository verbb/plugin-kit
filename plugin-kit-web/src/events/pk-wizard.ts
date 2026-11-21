export type PkWizardDirection = 'next' | 'back' | 'jump';

export type PkStepChangeDetail = {
    /** Value of the step being left. */
    from: string;
    /** Value of the step being opened. */
    to: string;
    direction: PkWizardDirection;
};

/** Emitted before a wizard moves to another step. Prevent it to stay, for example while validating. */
export class PkStepChangeEvent extends Event {
    readonly detail: PkStepChangeDetail;

    constructor(detail: PkStepChangeDetail) {
        super('pk-step-change', { bubbles: true, cancelable: true, composed: true });
        this.detail = detail;
    }
}

/** Emitted when the primary action is pressed on the last step. Prevent it to stop a form submission. */
export class PkWizardFinishEvent extends Event {
    readonly detail: { step: string };

    constructor(step: string) {
        super('pk-wizard-finish', { bubbles: true, cancelable: true, composed: true });
        this.detail = { step };
    }
}

/** Emitted when the wizard's Cancel button is pressed. */
export class PkWizardCancelEvent extends Event {
    readonly detail: { step: string };

    constructor(step: string) {
        super('pk-wizard-cancel', { bubbles: true, cancelable: true, composed: true });
        this.detail = { step };
    }
}

declare global {
    interface GlobalEventHandlersEventMap {
        'pk-step-change': PkStepChangeEvent;
        'pk-wizard-finish': PkWizardFinishEvent;
        'pk-wizard-cancel': PkWizardCancelEvent;
    }
}
