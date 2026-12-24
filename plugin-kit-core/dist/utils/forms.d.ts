export interface ErrorContent {
    heading: string;
    text: string;
    trace: string;
    traceAsString: string;
    traceAsArray: string[];
}
export type ErrorMessageOptions = {
    /**
     * Include the browser's JavaScript stack trace when the server sent no trace.
     * Hidden by default. Hosts should only turn this on when Craft is in Dev Mode.
     */
    showStack?: boolean;
};
interface ServerError {
    response?: {
        statusText?: string;
        data?: {
            message?: string;
            error?: string;
            file?: string;
            line?: string;
            trace?: Array<{
                file?: string;
                line?: string;
            }>;
        };
    };
    message?: string;
    stack?: string;
}
export declare const getErrorMessage: (error: ServerError | null | undefined, maxTraceLines?: number, { showStack }?: ErrorMessageOptions) => ErrorContent;
export {};
//# sourceMappingURL=forms.d.ts.map