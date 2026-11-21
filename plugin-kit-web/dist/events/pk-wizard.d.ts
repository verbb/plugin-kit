export type PkWizardDirection = 'next' | 'back' | 'jump';
export type PkStepChangeDetail = {
    /** Value of the step being left. */
    from: string;
    /** Value of the step being opened. */
    to: string;
    direction: PkWizardDirection;
};
/** Emitted before a wizard moves to another step. Prevent it to stay, for example while validating. */
export declare class PkStepChangeEvent extends Event {
    readonly detail: PkStepChangeDetail;
    constructor(detail: PkStepChangeDetail);
}
/** Emitted when the primary action is pressed on the last step. Prevent it to stop a form submission. */
export declare class PkWizardFinishEvent extends Event {
    readonly detail: {
        step: string;
    };
    constructor(step: string);
}
/** Emitted when the wizard's Cancel button is pressed. */
export declare class PkWizardCancelEvent extends Event {
    readonly detail: {
        step: string;
    };
    constructor(step: string);
}
declare global {
    interface GlobalEventHandlersEventMap {
        'pk-step-change': PkStepChangeEvent;
        'pk-wizard-finish': PkWizardFinishEvent;
        'pk-wizard-cancel': PkWizardCancelEvent;
    }
}
//# sourceMappingURL=pk-wizard.d.ts.map