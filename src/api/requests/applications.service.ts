import type {
    ApplicationQuotaStorageResponse,
    ApplicationReservedStorageResponse,
    ApplicationStorageResponse,
    ApplicationUsedStorageResponse,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/index.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type ApplicationsCalls = {
    get: {
        storage: {
            (): Promise<ApplicationStorageResponse>;
            used: () => Promise<ApplicationUsedStorageResponse>;
            reserved: () => Promise<ApplicationReservedStorageResponse>;
            quota: () => Promise<ApplicationQuotaStorageResponse>;
        };
    };
};

export class ApplicationsRequestService
    extends BaseRequestService
    implements RequestServicePort<ApplicationsCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/applications' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): ApplicationsCalls {
        const storage = Object.assign(this._getStorage.bind(this), {
            used: this._getUsedStorage.bind(this),
            reserved: this._getReservedStorage.bind(this),
            quota: this._getQuotaStorage.bind(this),
        });

        return {
            get: {
                storage,
            },
        };
    }

    private async _getStorage(): Promise<ApplicationStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/storage'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ApplicationStorageResponse;
    }

    private async _getUsedStorage(): Promise<ApplicationUsedStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/storage/used'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ApplicationUsedStorageResponse;
    }

    private async _getReservedStorage(): Promise<ApplicationReservedStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/storage/reserved'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ApplicationReservedStorageResponse;
    }

    private async _getQuotaStorage(): Promise<ApplicationQuotaStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/storage/quota'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ApplicationQuotaStorageResponse;
    }
}
