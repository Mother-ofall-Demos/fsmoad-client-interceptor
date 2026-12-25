import {
    FSMOAD_INVALID_REQUEST_URL_ERROR_NAME,
    FSMOAD_MISSING_PATH_PARAMETER_ERROR_NAME,
    FSMOAD_UNSUPPORTED_HTTP_METHOD_ERROR_NAME,
} from '../constants/index.ts';

export class InvalidRequestUrlError extends Error {
    constructor() {
        super('Request URL must contain an HTTP method and a path.');
        this.name = FSMOAD_INVALID_REQUEST_URL_ERROR_NAME;
    }
}

export class UnsupportedHttpMethodError extends Error {
    constructor(method: string) {
        super(`Unsupported HTTP method: ${method}`);
        this.name = FSMOAD_UNSUPPORTED_HTTP_METHOD_ERROR_NAME;
    }
}

export class MissingPathParameterError extends Error {
    constructor(name: string) {
        super(`Missing path parameter: ${name}`);
        this.name = FSMOAD_MISSING_PATH_PARAMETER_ERROR_NAME;
    }
}
