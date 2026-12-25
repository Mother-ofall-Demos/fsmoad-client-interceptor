import { FSMOAD_MISSING_API_CLIENT_CONFIG_ERROR_NAME } from '../constants/index.ts';

export class MissingApiClientConfigError extends Error {
    constructor(missingFields: string[]) {
        super('Missing API client configuration. Missing fields: ' + missingFields.join(', '));
        this.name = FSMOAD_MISSING_API_CLIENT_CONFIG_ERROR_NAME;
    }
}
