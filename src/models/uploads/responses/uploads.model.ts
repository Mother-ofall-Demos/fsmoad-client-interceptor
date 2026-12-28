import type { UploadStatus } from '../../../types/uploads/index.ts';
import type { JsonValue } from '../../json-value.model.ts';
import type { PaginationMetadata } from '../../pagination-metadata.model.ts';
import type { WorkspaceResponse } from '../../workspaces/responses/workspaces.model.ts';
import type { UploadChunkResponse } from './upload-chunk.model.ts';

export interface UploadResponse {
    id: string;
    name: string;
    namespace: string;
    mimeType: string;
    extension: string;
    totalSizeBytes: string;
    metadata: Record<string, JsonValue>;
    status: UploadStatus;
    createdAt: string;
    lastChunkUploadedAt: string | null;
    completedAt: string | null;
    expiresAt: string;
    workspace: WorkspaceResponse | null;
    lastChunkUploaded: UploadChunkResponse | null;
    fileChunks: UploadChunkResponse[];
    /** Pagination for fileChunks when supplied by the API. */
    partsPagination?: PaginationMetadata;
}

export interface UploadsResponse {
    data: UploadResponse[];
    pagination: PaginationMetadata;
}
