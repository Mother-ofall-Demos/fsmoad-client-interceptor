import type { GetIndexResponse } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type SystemCalls = {
    get: () => Promise<GetIndexResponse>;
};

export class SystemRequestService
    extends BaseRequestService
    implements RequestServicePort<SystemCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): SystemCalls {
        return { get: this._getIndex.bind(this) };
    }

    private async _getIndex(): Promise<GetIndexResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as GetIndexResponse;
    }
}
