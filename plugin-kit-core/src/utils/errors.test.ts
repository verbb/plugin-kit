import { describe, expect, it } from 'vitest';

import { resolveConnectError } from './connect';
import { getErrorMessage } from './forms';

const labels = { errorHeading: 'Connection error', genericError: 'Unable to connect.' };

const browserError = () => {
    return Object.assign(new Error('Request failed'), { stack: 'Error: Request failed\n    at send (app.js:1:2)' });
};

const serverError = () => {
    return Object.assign(browserError(), {
        response: {
            statusText: 'Internal Server Error',
            data: {
                message: 'Provider failed',
                file: '/app/Provider.php',
                line: '10',
                trace: [
                    { file: '/app/A.php', line: '1' },
                    { file: '/app/B.php', line: '2' },
                ],
            },
        },
    });
};

describe('getErrorMessage', () => {
    it('hides the browser stack trace by default', () => {
        for (const content of [getErrorMessage(browserError()), getErrorMessage(browserError(), 5, {})]) {
            expect(content.text).toBe('Request failed');
            expect(content.trace).toBe('');
            expect(content.traceAsString).toBe('');
            expect(content.traceAsArray).toEqual([]);
        }
    });

    it('includes the browser stack trace when asked', () => {
        const content = getErrorMessage(browserError(), undefined, { showStack: true });

        expect(content.traceAsArray).toEqual(['Error: Request failed\n    at send (app.js:1:2)']);
        expect(content.traceAsString).toBe('Error: Request failed<br>    at send (app.js:1:2)');
    });

    it('hides the browser stack trace when the server responds without a trace', () => {
        const error = Object.assign(browserError(), { response: { data: { message: 'Not allowed' } } });

        expect(getErrorMessage(error).text).toBe('Not allowed');
        expect(getErrorMessage(error).traceAsArray).toEqual([]);
        expect(getErrorMessage(error, 5, { showStack: true }).traceAsArray).toEqual([error.stack]);
    });

    it('keeps the server trace, and its line limit, whether or not the stack is shown', () => {
        const full = ['/app/Provider.php:10', '/app/A.php:1', '/app/B.php:2'];

        expect(getErrorMessage(serverError()).traceAsArray).toEqual(full);
        expect(getErrorMessage(serverError(), 5, { showStack: true }).traceAsArray).toEqual(full);
        expect(getErrorMessage(serverError(), 1).traceAsArray).toEqual(full.slice(0, 2));
    });
});

describe('resolveConnectError', () => {
    it('only includes the browser stack trace when asked', () => {
        expect(resolveConnectError(browserError(), labels).traceAsArray).toEqual([]);
        expect(resolveConnectError(browserError(), labels, { showStack: true }).traceAsArray).toHaveLength(1);
    });

    it('keeps the server trace', () => {
        expect(resolveConnectError(serverError(), labels).traceAsArray).toHaveLength(3);
    });
});
