/**
 * Public entry point for the FSMOAD files-api client.
 * Export client functions, interceptors, and API declarations from this module.
 */
export * as Fsmoad from './fsmoad.ts';

/**
 * Export directly the FSMOAD API client.
 */
export { FsmoadApiClient } from './api/client.service.ts';
export type {
    ApiClientConfig as FsmoadApiClientConfig,
    FileContentDisposition as FsmoadFileContentDisposition,
    UploadStatus as FsmoadUploadStatus,
    UploadChunkStatus as FsmoadUploadChunkStatus,
} from './types/index.ts';
export {
    FILE_CONTENT_DISPOSITIONS as FSMOAD_FILE_CONTENT_DISPOSITIONS,
    FILE_STATUSES as FSMOAD_FILE_STATUSES,
    UPLOAD_STATUSES as FSMOAD_UPLOAD_STATUSES,
    UPLOAD_CHUNK_STATUSES as FSMOAD_UPLOAD_CHUNK_STATUSES,
} from './types/index.ts';
export type {
    ApiErrorResponse as FsmoadApiErrorResponse,
    QuotaStorageResponse as FsmoadQuotaStorageResponse,
    ReservedStorageResponse as FsmoadReservedStorageResponse,
    StorageResponse as FsmoadStorageResponse,
    UsedStorageResponse as FsmoadUsedStorageResponse,
    CompleteUploadSessionRequest as FsmoadCompleteUploadSessionRequest,
    CreateUploadSessionRequest as FsmoadCreateUploadSessionRequest,
    CreateUploadSessionRequestBody as FsmoadCreateUploadSessionRequestBody,
    CreateUploadSessionRequestQuery as FsmoadCreateUploadSessionRequestQuery,
    CreateWorkspaceRequest as FsmoadCreateWorkspaceRequest,
    CreateWorkspaceRequestBody as FsmoadCreateWorkspaceRequestBody,
    CreateWorkspaceRequestQuery as FsmoadCreateWorkspaceRequestQuery,
    DeleteFileByIdRequest as FsmoadDeleteFileByIdRequest,
    DeleteUploadByIdRequest as FsmoadDeleteUploadByIdRequest,
    DeleteWorkspaceByIdRequest as FsmoadDeleteWorkspaceByIdRequest,
    DeleteWorkspaceByIdRequestBody as FsmoadDeleteWorkspaceByIdRequestBody,
    FileResponse as FsmoadFileResponse,
    FileStatus as FsmoadFileStatus,
    FilesResponse as FsmoadFilesResponse,
    GetFileByIdRequest as FsmoadGetFileByIdRequest,
    GetFileContentRequest as FsmoadGetFileContentRequest,
    GetFileContentByWorkspaceIdRequest as FsmoadGetFileContentByWorkspaceIdRequest,
    GetFileContentByWorkspaceSlugRequest as FsmoadGetFileContentByWorkspaceSlugRequest,
    GetFileContentRequestQuery as FsmoadGetFileContentRequestQuery,
    GetFileContentRequestHeaders as FsmoadGetFileContentRequestHeaders,
    GetFilesRequest as FsmoadGetFilesRequest,
    GetFilesRequestQuery as FsmoadGetFilesRequestQuery,
    GetIndexResponse as FsmoadGetIndexResponse,
    GetUploadByIdRequest as FsmoadGetUploadByIdRequest,
    GetUploadByIdRequestQuery as FsmoadGetUploadByIdRequestQuery,
    GetUploadPartRequest as FsmoadGetUploadPartRequest,
    GetUploadsRequest as FsmoadGetUploadsRequest,
    GetUploadsRequestQuery as FsmoadGetUploadsRequestQuery,
    GetWorkspaceByIdRequest as FsmoadGetWorkspaceByIdRequest,
    GetWorkspaceNameExistsRequest as FsmoadGetWorkspaceNameExistsRequest,
    GetWorkspaceNameExistsRequestQuery as FsmoadGetWorkspaceNameExistsRequestQuery,
    GetWorkspaceSlugExistsRequest as FsmoadGetWorkspaceSlugExistsRequest,
    GetWorkspaceSlugExistsRequestQuery as FsmoadGetWorkspaceSlugExistsRequestQuery,
    HeadFileContentRequest as FsmoadHeadFileContentRequest,
    HeadFileContentRequestQuery as FsmoadHeadFileContentRequestQuery,
    HeadUploadByIdRequest as FsmoadHeadUploadByIdRequest,
    HealthComponent as FsmoadHealthComponent,
    HealthResponse as FsmoadHealthResponse,
    HealthStatus as FsmoadHealthStatus,
    JsonValue as FsmoadJsonValue,
    PaginationMetadata as FsmoadPaginationMetadata,
    RestoreFileByIdRequest as FsmoadRestoreFileByIdRequest,
    RestoreFileByIdResponse as FsmoadRestoreFileByIdResponse,
    UpdateFileByIdRequest as FsmoadUpdateFileByIdRequest,
    UpdateFileByIdRequestBody as FsmoadUpdateFileByIdRequestBody,
    UpdateFileByIdRequestQuery as FsmoadUpdateFileByIdRequestQuery,
    UpdateFileWorkspaceRequest as FsmoadUpdateFileWorkspaceRequest,
    UpdateFileWorkspaceRequestBody as FsmoadUpdateFileWorkspaceRequestBody,
    UpdateFileWorkspaceResponse as FsmoadUpdateFileWorkspaceResponse,
    UploadFileRequest as FsmoadUploadFileRequest,
    UploadFileMultipartRequestBody as FsmoadUploadFileMultipartRequestBody,
    UploadFileBinaryRequestBody as FsmoadUploadFileBinaryRequestBody,
    UploadFileRequestHeaders as FsmoadUploadFileRequestHeaders,
    UploadFileRequestQuery as FsmoadUploadFileRequestQuery,
    UpdateWorkspaceByIdRequest as FsmoadUpdateWorkspaceByIdRequest,
    UpdateWorkspaceByIdRequestBody as FsmoadUpdateWorkspaceByIdRequestBody,
    UpdateWorkspaceNameRequest as FsmoadUpdateWorkspaceNameRequest,
    UpdateWorkspaceNameRequestBody as FsmoadUpdateWorkspaceNameRequestBody,
    UpdateWorkspaceNameRequestQuery as FsmoadUpdateWorkspaceNameRequestQuery,
    UpdateWorkspaceSlugRequest as FsmoadUpdateWorkspaceSlugRequest,
    UpdateWorkspaceSlugRequestBody as FsmoadUpdateWorkspaceSlugRequestBody,
    UpdateWorkspaceSlugRequestQuery as FsmoadUpdateWorkspaceSlugRequestQuery,
    UploadChunkResponse as FsmoadUploadChunkResponse,
    UploadResponse as FsmoadUploadResponse,
    UploadSessionPartByIdentifierRequest as FsmoadUploadSessionPartByIdentifierRequest,
    UploadSessionPartRequest as FsmoadUploadSessionPartRequest,
    UploadSessionPartRequestBody as FsmoadUploadSessionPartRequestBody,
    UploadSessionPartRequestHeaders as FsmoadUploadSessionPartRequestHeaders,
    UploadSessionPartRequestQuery as FsmoadUploadSessionPartRequestQuery,
    UploadsResponse as FsmoadUploadsResponse,
    WorkspaceNameExistsResponse as FsmoadWorkspaceNameExistsResponse,
    WorkspaceResponse as FsmoadWorkspaceResponse,
    WorkspaceSlugExistsResponse as FsmoadWorkspaceSlugExistsResponse,
    WorkspacesResponse as FsmoadWorkspacesResponse,
} from './models/index.ts';

/**
 * Export error constants and exception classes.
 */
export { FSMOAD_BROWSER_ENVIRONMENT_ERROR_NAME } from './errors/constants/index.ts';
export { BrowserEnvironmentError as FsmoadBrowserEnvironmentError } from './errors/exceptions/index.ts';
export { FSMOAD_MISSING_API_CLIENT_CONFIG_ERROR_NAME } from './errors/constants/index.ts';
export { MissingApiClientConfigError as FsmoadMissingApiClientConfigError } from './errors/exceptions/index.ts';
export { FSMOAD_ADMIN_RESTRICTED_API_KEY_ERROR_NAME } from './errors/constants/index.ts';
export { AdminRestrictedApiKeyError as FsmoadAdminRestrictedApiKeyError } from './errors/exceptions/index.ts';
export { FSMOAD_NOT_HTTPS_ERROR_NAME } from './errors/constants/index.ts';
export { NotHttpsError as FsmoadNotHttpsError } from './errors/exceptions/index.ts';
export { FSMOAD_INVALID_REQUEST_URL_ERROR_NAME } from './errors/constants/index.ts';
export { InvalidRequestUrlError as FsmoadInvalidRequestUrlError } from './errors/exceptions/index.ts';
export { FSMOAD_UNSUPPORTED_HTTP_METHOD_ERROR_NAME } from './errors/constants/index.ts';
export { UnsupportedHttpMethodError as FsmoadUnsupportedHttpMethodError } from './errors/exceptions/index.ts';
export { FSMOAD_MISSING_PATH_PARAMETER_ERROR_NAME } from './errors/constants/index.ts';
export { MissingPathParameterError as FsmoadMissingPathParameterError } from './errors/exceptions/index.ts';
export { FSMOAD_API_RESPONSE_ERROR_NAME } from './errors/constants/index.ts';
export { ApiResponseError as FsmoadApiResponseError } from './errors/exceptions/index.ts';
