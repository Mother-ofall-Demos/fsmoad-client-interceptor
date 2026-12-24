import type { GetUploadsRequest, UploadsResponse } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type UploadsCalls = {
    get: (params?: GetUploadsRequest) => Promise<UploadsResponse>;
};

export class UploadsRequestService
    extends BaseRequestService
    implements RequestServicePort<UploadsCalls>
{
    protected readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/uploads' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): UploadsCalls {
        return {
            get: this._getAllUploads.bind(this),
        };
    }

    private async _getAllUploads(params?: GetUploadsRequest): Promise<UploadsResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UploadsResponse;
    }
}
