import type {
    DeleteFileByIdRequest,
    FileResponse,
    FilesResponse,
    GetFileByIdRequest,
    GetFileContentRequest,
    GetFileContentByWorkspaceIdRequest,
    GetFileContentByWorkspaceSlugRequest,
    GetFilesRequest,
    HeadFileContentRequest,
    RestoreFileByIdRequest,
    RestoreFileByIdResponse,
    UpdateFileByIdRequest,
    UpdateFileWorkspaceRequest,
    UpdateFileWorkspaceResponse,
    UploadFileMultipartRequestBody,
    UploadFileRequest,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type FilesCalls = {
    get: {
        (params?: GetFilesRequest): Promise<FilesResponse>;
        byId: {
            (params: GetFileByIdRequest): Promise<FileResponse>;
            /** Returns the unread content response, including download headers. */
            content: (params: GetFileContentRequest) => Promise<Response>;
        };
        byWorkspaceId: {
            /** Returns the unread content response for a file in the specified workspace. */
            content: (params: GetFileContentByWorkspaceIdRequest) => Promise<Response>;
        };
        byWorkspaceSlug: {
            /** Returns unread file content; omitting namespace searches across workspace namespaces. */
            content: (params: GetFileContentByWorkspaceSlugRequest) => Promise<Response>;
        };
    };
    head: {
        byId: {
            /** Returns the content headers without reading file bytes. */
            content: (params: HeadFileContentRequest) => Promise<Response>;
        };
    };
    post: {
        (params: UploadFileRequest): Promise<FileResponse>;
        restore: (params: RestoreFileByIdRequest) => Promise<RestoreFileByIdResponse>;
    };
    patch: {
        (params: UpdateFileByIdRequest): Promise<FileResponse>;
        workspace: (params: UpdateFileWorkspaceRequest) => Promise<UpdateFileWorkspaceResponse>;
    };
    delete: (params: DeleteFileByIdRequest) => Promise<void>;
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
        const byId = Object.assign(this._getFileById.bind(this), {
            content: this._getFileContent.bind(this),
        });
        const get = Object.assign(this._getAllFiles.bind(this), {
            byId,
            byWorkspaceId: {
                content: this._getFileContentByWorkspaceId.bind(this),
            },
            byWorkspaceSlug: {
                content: this._getFileContentByWorkspaceSlug.bind(this),
            },
        });
        const post = Object.assign(this._uploadFile.bind(this), {
            restore: this._restoreFileById.bind(this),
        });
        const patch = Object.assign(this._updateFileById.bind(this), {
            workspace: this._updateFileWorkspace.bind(this),
        });

        return {
            get,
            head: {
                byId: {
                    content: this._headFileContent.bind(this),
                },
            },
            post,
            patch,
            delete: this._deleteFileById.bind(this),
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

    private async _getFileById(params: GetFileByIdRequest): Promise<FileResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:fileId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _getFileContent(params: GetFileContentRequest): Promise<Response> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:fileId/content'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return response;
    }

    private async _getFileContentByWorkspaceId(
        params: GetFileContentByWorkspaceIdRequest,
    ): Promise<Response> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:workspaceId/:fileId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return response;
    }

    private async _getFileContentByWorkspaceSlug(
        params: GetFileContentByWorkspaceSlugRequest,
    ): Promise<Response> {
        const path =
            params?.path?.namespace === undefined
                ? '/:workspaceSlug/:fileName.:extension'
                : '/:workspaceSlug/:namespace/:fileName.:extension';
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', path),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return response;
    }

    private async _headFileContent(params: HeadFileContentRequest): Promise<Response> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.HEAD, '1', '/:fileId/content'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response, { readBody: false });
        }

        return response;
    }

    private async _uploadFile(params: UploadFileRequest): Promise<FileResponse> {
        let body: Blob | BufferSource | FormData;
        if ('file' in params.body) {
            body = new FormData();
            body.append('workspaceId', params.body.workspaceId);
            body.append('name', params.body.name);
            body.append('namespace', params.body.namespace);
            body.append(
                'file',
                await this._toUploadBlob(params.body.file),
                params.body.file.name ?? 'blob',
            );
        } else {
            body =
                params.body instanceof ArrayBuffer || ArrayBuffer.isView(params.body)
                    ? params.body
                    : await this._toUploadBlob(params.body);
        }

        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.POST, '1', ''),
            { ...params, body },
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _restoreFileById(
        params: RestoreFileByIdRequest,
    ): Promise<RestoreFileByIdResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.POST, '1', '/:fileId/restore'),
            params,
        );

        if (response.status === 304) {
            return;
        }

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _updateFileById(params: UpdateFileByIdRequest): Promise<FileResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PATCH, '1', '/:fileId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _updateFileWorkspace(
        params: UpdateFileWorkspaceRequest,
    ): Promise<UpdateFileWorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PATCH, '1', '/:fileId/workspace'),
            params,
        );

        if (response.status === 304) {
            return;
        }

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as FileResponse;
    }

    private async _deleteFileById(params: DeleteFileByIdRequest): Promise<void> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.DELETE, '1', '/:fileId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }
    }

    private async _toUploadBlob(file: UploadFileMultipartRequestBody['file']): Promise<Blob> {
        return file instanceof Blob
            ? file
            : new Blob([await file.arrayBuffer()], { type: file.type });
    }
}
