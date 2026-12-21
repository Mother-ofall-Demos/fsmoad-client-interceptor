import { BrowserEnvironmentError } from '../errors/exceptions/index.ts';
import type { ApiClientConfig } from '../types/index.ts';

export class FsmoadApiClient {
    private readonly _apiKey: string;
    private readonly _baseUrl: string;
    private readonly _timeoutMs: number;
    private readonly _useInBrowser?: boolean;
    private readonly _useHttps?: boolean;

    constructor(config: ApiClientConfig) {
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
}
