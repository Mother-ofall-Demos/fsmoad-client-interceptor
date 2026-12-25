import {
    FSMOAD_BROWSER_ENVIRONMENT_ERROR_NAME,
    FSMOAD_NOT_HTTPS_ERROR_NAME,
} from '../constants/index.ts';

export class BrowserEnvironmentError extends Error {
    constructor() {
        super(
            'FsmoadApiClient is configured to be used in a browser environment, but no window object is available.',
        );
        this.name = FSMOAD_BROWSER_ENVIRONMENT_ERROR_NAME;
    }
}

export class NotHttpsError extends Error {
    constructor() {
        super('FsmoadApiClient is configured to use HTTPS, but the base URL is not using HTTPS.');
        this.name = FSMOAD_NOT_HTTPS_ERROR_NAME;
    }
}
