import { FSMOAD_ADMIN_RESTRICTED_API_KEY_ERROR_NAME } from '../constants/index.ts';

export class AdminRestrictedApiKeyError extends Error {
    constructor() {
        super('Admin API keys are not allowed for this client.');
        this.name = FSMOAD_ADMIN_RESTRICTED_API_KEY_ERROR_NAME;
    }
}
