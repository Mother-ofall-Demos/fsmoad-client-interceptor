import { FSMOAD_ADMIN_API_KEY_PREFIX } from '../constants/index.ts';
import {
    BrowserEnvironmentError,
    MissingApiClientConfigError,
    AdminRestrictedApiKeyError,
} from '../errors/exceptions/index.ts';
import type { ApiClientConfig } from '../types/index.ts';

export class FsmoadApiClient {
    private readonly _apiKey: string;
    private readonly _baseUrl: string;
    private readonly _timeoutMs: number;
    private readonly _useInBrowser?: boolean;
    private readonly _useHttps?: boolean;

    constructor(config: ApiClientConfig) {
        // validate the provided configuration
        this._validateConfig(config);

        // validate that the provided API key is not an admin key
        if (!this._isAdminApiKey(config.apiKey)) {
            throw new AdminRestrictedApiKeyError();
        }

        // initialize configuration values from the provided config object
        this._apiKey = config.apiKey;
        this._baseUrl = config.baseUrl;
        this._timeoutMs = config.timeoutMs;
        this._useInBrowser = config.useInBrowser ?? false;
        this._useHttps = config.useHttps ?? true;

        // check if the client is being used in a browser environment
        if (this._useInBrowser && typeof window === 'undefined') {
            throw new BrowserEnvironmentError();
        }
    }

    private _validateConfig(config: ApiClientConfig) {
        const missingFields: string[] = [];
        if (!config.apiKey) missingFields.push('apiKey');
        if (!config.baseUrl) missingFields.push('baseUrl');
        if (!config.timeoutMs) missingFields.push('timeoutMs');
        if (missingFields.length > 0) {
            throw new MissingApiClientConfigError(missingFields);
        }
    }

    private _isAdminApiKey(apiKey: string): boolean {
        return apiKey.startsWith(FSMOAD_ADMIN_API_KEY_PREFIX);
    }
}
