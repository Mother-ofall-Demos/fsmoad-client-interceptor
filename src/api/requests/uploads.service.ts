import type {
    CompleteUploadSessionRequest,
    CreateUploadSessionRequest,
    DeleteUploadByIdRequest,
    FileResponse,
    GetUploadByIdRequest,
    GetUploadPartRequest,
    GetUploadsRequest,
    HeadUploadByIdRequest,
    UploadChunkResponse,
    UploadResponse,
    UploadSessionPartByIdentifierRequest,
    UploadSessionPartRequest,
    UploadSessionPartRequestBody,
    UploadsResponse,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type UploadsCalls = {
    get: {
        (params?: GetUploadsRequest): Promise<UploadsResponse>;
        byId: {
            (params: GetUploadByIdRequest): Promise<UploadResponse>;
            /** Returns the unread bytes of a completed part, including download headers. */
            part: (params: GetUploadPartRequest) => Promise<Response>;
        };
    };
    head: {
        /** Returns Upload-Offset, Upload-Committed-Bytes and Upload-Length without a body. */
        byId: (params: HeadUploadByIdRequest) => Promise<Response>;
    };
    post: {
        (params: CreateUploadSessionRequest): Promise<UploadResponse>;
        /** Completes the upload session and returns the published file metadata. */
        complete: (params: CompleteUploadSessionRequest) => Promise<FileResponse>;
    };
    put: {
        /** Uploads one complete part of at most 5 MiB, identified by UUID or part sign. */
        part: (params: UploadSessionPartByIdentifierRequest) => Promise<UploadChunkResponse>;
    };
    /** Uploads one complete part of at most 5 MiB at the required byte offset. */
    patch: (params: UploadSessionPartRequest) => Promise<UploadChunkResponse>;
    /** Cancels the upload session and removes its staging parts. */
    delete: (params: DeleteUploadByIdRequest) => Promise<void>;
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
        const byId = Object.assign(this._getUploadById.bind(this), {
            part: this._getUploadPart.bind(this),
        });
        const get = Object.assign(this._getAllUploads.bind(this), {
            byId,
        });
        const post = Object.assign(this._createUploadSession.bind(this), {
            complete: this._completeUploadSession.bind(this),
        });

        return {
            get,
            head: {
                byId: this._headUploadById.bind(this),
            },
            post,
            put: {
                part: this._uploadSessionPartByIdentifier.bind(this),
            },
            patch: this._uploadSessionPart.bind(this),
            delete: this._deleteUploadById.bind(this),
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

    private async _getUploadPart(params: GetUploadPartRequest): Promise<Response> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:uploadId/parts/:partIdentifier'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return response;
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

    private async _completeUploadSession(
        params: CompleteUploadSessionRequest,
    ): Promise<FileResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.POST, '1', '/:uploadId/complete'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _uploadSessionPart(
        params: UploadSessionPartRequest,
    ): Promise<UploadChunkResponse> {
        const body = await this._toUploadPartBody(params.body);

        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PATCH, '1', '/:uploadId'),
            { ...params, body },
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UploadChunkResponse;
    }

    private async _uploadSessionPartByIdentifier(
        params: UploadSessionPartByIdentifierRequest,
    ): Promise<UploadChunkResponse> {
        const body = await this._toUploadPartBody(params.body);

        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PUT, '1', '/:uploadId/parts/:partIdentifier'),
            { ...params, body },
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as UploadChunkResponse;
    }

    private async _deleteUploadById(params: DeleteUploadByIdRequest): Promise<void> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.DELETE, '1', '/:uploadId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }
    }

    private async _toUploadPartBody(
        body: UploadSessionPartRequestBody,
    ): Promise<Blob | BufferSource> {
        return body instanceof Blob || body instanceof ArrayBuffer || ArrayBuffer.isView(body)
            ? body
            : new Blob([await body.arrayBuffer()]);
    }
}
