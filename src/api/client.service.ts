import { FSMOAD_ADMIN_API_KEY_PREFIX } from '../constants/index.ts';
import {
    BrowserEnvironmentError,
    MissingApiClientConfigError,
    AdminRestrictedApiKeyError,
    NotHttpsError,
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

        // check if the client is being used in a browser environment
        if (config.useInBrowser && this._isBrowserEnvironment()) {
            throw new BrowserEnvironmentError();
        }

        // check if the baseUrl is using HTTPS when useHttps is true
        if (config.useHttps && !this._isHttps(config.baseUrl)) {
            throw new NotHttpsError();
        }

        // initialize configuration values from the provided config object
        this._apiKey = config.apiKey;
        this._baseUrl = config.baseUrl;
        this._timeoutMs = config.timeoutMs ?? 10000;
        this._useInBrowser = config.useInBrowser ?? false;
        this._useHttps = config.useHttps ?? true;
    }

    private _validateConfig(config: ApiClientConfig) {
        const missingFields: string[] = [];
        if (!config.apiKey) missingFields.push('apiKey');
        if (!config.baseUrl) missingFields.push('baseUrl');
        if (missingFields.length > 0) {
            throw new MissingApiClientConfigError(missingFields);
        }
    }

    private _isAdminApiKey(apiKey: string): boolean {
        return apiKey.startsWith(FSMOAD_ADMIN_API_KEY_PREFIX);
    }

    private _isBrowserEnvironment(): boolean {
        return typeof window !== 'undefined';
    }

    private _isHttps(baseUrl: string): boolean {
        return baseUrl.startsWith('https://');
    }
}
