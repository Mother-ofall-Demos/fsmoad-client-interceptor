export { FsmoadApiClient as ApiClient } from './api/client.service.ts';
export type { ApiClientConfig } from './types/index.ts';
export type {
    ApiErrorResponse,
    ApplicationQuotaStorageResponse,
    ApplicationReservedStorageResponse,
    ApplicationStorageResponse,
    ApplicationUsedStorageResponse,
    CreateWorkspaceRequest,
    CreateWorkspaceRequestBody,
    CreateWorkspaceRequestQuery,
    DeleteWorkspaceByIdRequest,
    DeleteWorkspaceByIdRequestBody,
    GetWorkspaceByIdRequest,
    GetWorkspaceNameExistsRequest,
    GetWorkspaceNameExistsRequestQuery,
    GetWorkspaceSlugExistsRequest,
    GetWorkspaceSlugExistsRequestQuery,
    HealthComponent,
    HealthResponse,
    HealthStatus,
    UpdateWorkspaceByIdRequest,
    UpdateWorkspaceByIdRequestBody,
    UpdateWorkspaceNameRequest,
    UpdateWorkspaceNameRequestBody,
    UpdateWorkspaceNameRequestQuery,
    UpdateWorkspaceSlugRequest,
    UpdateWorkspaceSlugRequestBody,
    UpdateWorkspaceSlugRequestQuery,
    WorkspaceNameExistsResponse,
    WorkspaceResponse,
    WorkspaceSlugExistsResponse,
    WorkspacesResponse,
} from './models/index.ts';

export * as models from './models/index.ts';
export * as errors from './errors/index.ts';
