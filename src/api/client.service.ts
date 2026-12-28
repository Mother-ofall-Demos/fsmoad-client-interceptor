import { FSMOAD_ADMIN_API_KEY_PREFIX } from '../constants/index.ts';
import {
    BrowserEnvironmentError,
    MissingApiClientConfigError,
    AdminRestrictedApiKeyError,
    NotHttpsError,
} from '../errors/exceptions/index.ts';
import type { ApiClientConfig } from '../types/index.ts';
import { RequestInterceptorService } from './request-interceptor.service.ts';
import { StorageRequestService } from './requests/storage.service.ts';
import { FilesRequestService } from './requests/files.service.ts';
import { HealthRequestsService } from './requests/health.service.ts';
import { SystemRequestService } from './requests/system.service.ts';
import { UploadsRequestService } from './requests/uploads.service.ts';
import { WorkspacesRequestService } from './requests/workspaces.service.ts';

export class FsmoadApiClient {
    private readonly _apiKey: string;
    private readonly _baseUrl: string;
    private readonly _timeoutMs: number;
    private readonly _requestInterceptorService: RequestInterceptorService;

    // exported API calls
    public readonly health: HealthRequestsService['calls'];
    public readonly v1: {
        readonly get: SystemRequestService['calls']['get'];
        readonly storage: StorageRequestService['calls'];
        readonly uploads: UploadsRequestService['calls'];
        readonly files: FilesRequestService['calls'];
        readonly workspaces: WorkspacesRequestService['calls'];
    };

    constructor(config: ApiClientConfig) {
        // validate the provided configuration
        this._validateConfig(config);

        // validate that the provided API key is not an admin key
        if (this._isAdminApiKey(config.apiKey)) {
            throw new AdminRestrictedApiKeyError();
        }

        // check if the client is being used in a browser environment
        if (
            (config.useInBrowser && !this._isBrowserEnvironment()) ||
            (!config.useInBrowser && this._isBrowserEnvironment())
        ) {
            throw new BrowserEnvironmentError();
        }

        // check if the baseUrl is using HTTPS when useHttps is true
        const useHttpsSetting = typeof config.useHttps === 'boolean' ? config.useHttps : true;
        if (useHttpsSetting && !this._isHttps(config.baseUrl)) {
            throw new NotHttpsError();
        }

        // initialize configuration values from the provided config object
        this._apiKey = config.apiKey;
        this._baseUrl = config.baseUrl.replace(/\/$/, ''); // remove any trailing slash to be present
        this._timeoutMs = config.timeoutMs ?? 10000;

        // initialize requests interceptor service (will be injected to all api service instances)
        this._requestInterceptorService = new RequestInterceptorService(
            this._apiKey,
            this._baseUrl,
            this._timeoutMs,
        );

        // initialize API calls
        this.health = new HealthRequestsService({
            requestsInterceptorService: this._requestInterceptorService,
        }).calls;
        this.v1 = this._initializeV1ApiCalls();
    }

    private _initializeV1ApiCalls() {
        return {
            get: new SystemRequestService({
                requestsInterceptorService: this._requestInterceptorService,
            }).calls.get,

            storage: new StorageRequestService({
                requestsInterceptorService: this._requestInterceptorService,
            }).calls,

            files: new FilesRequestService({
                requestsInterceptorService: this._requestInterceptorService,
            }).calls,

            uploads: new UploadsRequestService({
                requestsInterceptorService: this._requestInterceptorService,
            }).calls,

            workspaces: new WorkspacesRequestService({
                requestsInterceptorService: this._requestInterceptorService,
            }).calls,
        };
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
