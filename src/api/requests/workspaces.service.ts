import type {
    CreateWorkspaceRequest,
    DeleteWorkspaceByIdRequest,
    GetWorkspaceByIdRequest,
    GetWorkspaceNameExistsRequest,
    GetWorkspaceSlugExistsRequest,
    UpdateWorkspaceByIdRequest,
    UpdateWorkspaceNameRequest,
    UpdateWorkspaceSlugRequest,
    WorkspaceNameExistsResponse,
    WorkspaceResponse,
    WorkspaceSlugExistsResponse,
    WorkspacesResponse,
} from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type WorkspacesCalls = {
    get: {
        (): Promise<WorkspacesResponse>;
        byId: (params: GetWorkspaceByIdRequest) => Promise<WorkspaceResponse>;
        name: {
            exists: (params: GetWorkspaceNameExistsRequest) => Promise<WorkspaceNameExistsResponse>;
        };
        slug: {
            exists: (params: GetWorkspaceSlugExistsRequest) => Promise<WorkspaceSlugExistsResponse>;
        };
    };
    post: (params: CreateWorkspaceRequest) => Promise<WorkspaceResponse>;
    put: (params: UpdateWorkspaceByIdRequest) => Promise<WorkspaceResponse>;
    patch: {
        name: (params: UpdateWorkspaceNameRequest) => Promise<WorkspaceResponse>;
        slug: (params: UpdateWorkspaceSlugRequest) => Promise<WorkspaceResponse>;
    };
    delete: (params: DeleteWorkspaceByIdRequest) => Promise<void>;
};

export class WorkspacesRequestService
    extends BaseRequestService
    implements RequestServicePort<WorkspacesCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/workspaces' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): WorkspacesCalls {
        const getAllWorkspaces = this._getAllWorkspaces.bind(this);
        // Function names are read-only by default; allow the name routes to use this property.
        Object.defineProperty(getAllWorkspaces, 'name', { writable: true, enumerable: true });

        const get = Object.assign(getAllWorkspaces, {
            byId: this._getWorkspaceById.bind(this),
            name: {
                exists: this._getWorkspaceNameExists.bind(this),
            },
            slug: {
                exists: this._getWorkspaceSlugExists.bind(this),
            },
        });

        return {
            get,
            post: this._createWorkspace.bind(this),
            put: this._updateWorkspaceById.bind(this),
            patch: {
                name: this._updateWorkspaceName.bind(this),
                slug: this._updateWorkspaceSlug.bind(this),
            },
            delete: this._deleteWorkspaceById.bind(this),
        };
    }

    private async _getAllWorkspaces(): Promise<WorkspacesResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspacesResponse;
    }

    private async _getWorkspaceById(params: GetWorkspaceByIdRequest): Promise<WorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/:workspaceId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceResponse;
    }

    private async _getWorkspaceNameExists(
        params: GetWorkspaceNameExistsRequest,
    ): Promise<WorkspaceNameExistsResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/name/exists'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceNameExistsResponse;
    }

    private async _getWorkspaceSlugExists(
        params: GetWorkspaceSlugExistsRequest,
    ): Promise<WorkspaceSlugExistsResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', '/slug/exists'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceSlugExistsResponse;
    }

    private async _createWorkspace(params: CreateWorkspaceRequest): Promise<WorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.POST, '1', ''),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceResponse;
    }

    private async _updateWorkspaceById(
        params: UpdateWorkspaceByIdRequest,
    ): Promise<WorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PUT, '1', '/:workspaceId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceResponse;
    }

    private async _updateWorkspaceName(
        params: UpdateWorkspaceNameRequest,
    ): Promise<WorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PATCH, '1', '/:workspaceId/name'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceResponse;
    }

    private async _updateWorkspaceSlug(
        params: UpdateWorkspaceSlugRequest,
    ): Promise<WorkspaceResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.PATCH, '1', '/:workspaceId/slug'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspaceResponse;
    }

    private async _deleteWorkspaceById(params: DeleteWorkspaceByIdRequest): Promise<void> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.DELETE, '1', '/:workspaceId'),
            params,
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }
    }
}
