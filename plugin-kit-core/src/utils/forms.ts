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

const nl2br = (str: string): string => {
    return str.replace(/\n/g, '<br>');
};

const getErrorHeading = (error: ServerError | null | undefined): string => {
    if (!error) {
        return 'An error has occurred';
    }

    // Server error status text (e.g., "Internal Server Error", "Bad Request")
    if (error.response?.statusText) {
        return error.response.statusText;
    }

    // Network errors or other client-side errors
    if (error.message?.includes('Network Error')) {
        return 'Network Error';
    }

    if (error.message?.includes('timeout')) {
        return 'Request Timeout';
    }

    // Default fallback
    return 'An error has occurred';
};

const getErrorText = (error: ServerError | null | undefined): string => {
    if (!error) {
        return '';
    }

    // Server-side error messages
    if (error.response?.data?.message) {
        return error.response.data.message;
    }

    if (error.response?.data?.error) {
        return error.response.data.error;
    }

    // Client-side error messages
    if (error.message) {
        return error.message;
    }

    // Fallback to string representation
    return String(error);
};

const getErrorTrace = (
    error: ServerError | null | undefined,
    maxTraceLines: number,
    showStack: boolean,
): { traces: string[], traceAsString: string } => {
    const traces: string[] = [];

    if (!error) {
        return {
            traces,
            traceAsString: '',
        };
    }

    // Server-side file and line information
    const file1 = error.response?.data?.file;
    const line1 = error.response?.data?.line;

    if (file1 && line1) {
        traces.push(`${file1}:${line1}`);
    }

    // Server-side stack trace (up to maxTraceLines)
    const traceArray = error.response?.data?.trace || [];

    for (let i = 0; i < Math.min(maxTraceLines, traceArray.length); i++) {
        const traceItem = traceArray[i];

        if (traceItem?.file && traceItem?.line) {
            traces.push(`${traceItem.file}:${traceItem.line}`);
        }
    }

    // Client-side stack trace - only when the host opts in, and there's no server-side trace.
    // Craft leaves its own trace out of responses when Dev Mode is off, but the browser always has a stack.
    if (showStack && error.stack && traces.length === 0) {
        traces.push(error.stack);
    }

    return {
        traces,
        traceAsString: traces.map(nl2br).join('<br>'),
    };
};

export const getErrorMessage = function(
    error: ServerError | null | undefined,
    maxTraceLines: number = 5,
    { showStack = false }: ErrorMessageOptions = {},
): ErrorContent {
    if (error == null) {
        return {
            heading: 'An error has occurred',
            text: '',
            trace: '',
            traceAsString: '',
            traceAsArray: [],
        };
    }

    const { traces, traceAsString } = getErrorTrace(error, maxTraceLines, showStack);

    return {
        heading: getErrorHeading(error),
        text: getErrorText(error),
        trace: traceAsString, // Keep for backward compatibility
        traceAsString,
        traceAsArray: traces,
    };
};
