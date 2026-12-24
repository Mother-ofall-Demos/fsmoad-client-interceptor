import type {
    CreateUploadSessionRequest,
    GetUploadByIdRequest,
    GetUploadsRequest,
    HeadUploadByIdRequest,
    UploadResponse,
    UploadsResponse,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type UploadsCalls = {
    get: {
        (params?: GetUploadsRequest): Promise<UploadsResponse>;
        byId: (params: GetUploadByIdRequest) => Promise<UploadResponse>;
    };
    head: {
        /** Returns the Upload-Offset and Upload-Length headers without a response body. */
        byId: (params: HeadUploadByIdRequest) => Promise<Response>;
    };
    post: (params: CreateUploadSessionRequest) => Promise<UploadResponse>;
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
        const get = Object.assign(this._getAllUploads.bind(this), {
            byId: this._getUploadById.bind(this),
        });

        return {
            get,
            head: {
                byId: this._headUploadById.bind(this),
            },
            post: this._createUploadSession.bind(this),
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

    private async _getUploadById(params: GetUploadByIdRequest): Promise<UploadResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:uploadId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UploadResponse;
    }

    private async _headUploadById(params: HeadUploadByIdRequest): Promise<Response> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.HEAD, '1', '/:uploadId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response, { readBody: false });
        }

        return response;
    }

    private async _createUploadSession(
        params: CreateUploadSessionRequest,
    ): Promise<UploadResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.POST, '1', ''),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UploadResponse;
    }
}
