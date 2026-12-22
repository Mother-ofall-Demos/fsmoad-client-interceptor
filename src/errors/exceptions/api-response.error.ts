import type { ApiErrorResponse } from '../../models/index.ts';
import { FSMOAD_API_RESPONSE_ERROR_NAME } from '../constants/index.ts';

export class ApiResponseError extends Error implements ApiErrorResponse {
    public readonly statusCode: number;
    public readonly error: string;
    public readonly requestId: string;

    constructor({ statusCode, error, message, requestId }: ApiErrorResponse) {
        super(message);
        this.name = FSMOAD_API_RESPONSE_ERROR_NAME;
        this.statusCode = statusCode;
        this.error = error;
        this.requestId = requestId;
    }
}
