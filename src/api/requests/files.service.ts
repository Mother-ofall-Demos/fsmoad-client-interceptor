import type { FilesResponse, GetFilesRequest } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type FilesCalls = {
    get: (params?: GetFilesRequest) => Promise<FilesResponse>;
};

export class FilesRequestService
    extends BaseRequestService
    implements RequestServicePort<FilesCalls>
{
    protected readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/files' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): FilesCalls {
        return {
            get: this._getAllFiles.bind(this),
        };
    }

    private async _getAllFiles(params?: GetFilesRequest): Promise<FilesResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FilesResponse;
    }
}
