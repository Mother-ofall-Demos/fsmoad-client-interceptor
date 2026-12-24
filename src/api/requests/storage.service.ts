import type {
    QuotaStorageResponse,
    ReservedStorageResponse,
    StorageResponse,
    UsedStorageResponse,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/index.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type StorageCalls = {
    get: {
        (): Promise<StorageResponse>;
        used: () => Promise<UsedStorageResponse>;
        reserved: () => Promise<ReservedStorageResponse>;
        quota: () => Promise<QuotaStorageResponse>;
    };
};

export class StorageRequestService
    extends BaseRequestService
    implements RequestServicePort<StorageCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/storage' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): StorageCalls {
        const get = Object.assign(this._getStorage.bind(this), {
            used: this._getUsedStorage.bind(this),
            reserved: this._getReservedStorage.bind(this),
            quota: this._getQuotaStorage.bind(this),
        });

        return {
            get,
        };
    }

    private async _getStorage(): Promise<StorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as StorageResponse;
    }

    private async _getUsedStorage(): Promise<UsedStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/used'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UsedStorageResponse;
    }

    private async _getReservedStorage(): Promise<ReservedStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/reserved'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ReservedStorageResponse;
    }

    private async _getQuotaStorage(): Promise<QuotaStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/quota'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as QuotaStorageResponse;
    }
}
