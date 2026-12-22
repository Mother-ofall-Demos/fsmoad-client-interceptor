import type { ApplicationStorageResponse } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/index.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type ApplicationsCalls = {
    get: {
        storage: () => Promise<ApplicationStorageResponse>;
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
        return {
            get: {
                storage: this._getStorage.bind(this),
            },
        };
    }

    private async _getStorage(): Promise<ApplicationStorageResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '/storage'),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as ApplicationStorageResponse;
    }
}
