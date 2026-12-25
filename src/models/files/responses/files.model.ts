import type { FileStatus } from '../../../types/files/index.ts';
import type { JsonValue } from '../../json-value.model.ts';
import type { PaginationMetadata } from '../../pagination-metadata.model.ts';
import type { WorkspaceResponse } from '../../workspaces/responses/workspaces.model.ts';

export interface FileResponse {
    id: string;
    name: string;
    namespace: string;
    mimeType: string;
    extension: string;
    metadata: Record<string, JsonValue>;
    sizeBytes: string;
    status: FileStatus;
    rowVersion: string;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    retentionUntil: string | null;
    purgedAt: string | null;
    workspace: WorkspaceResponse | null;
    contentPaths: {
        v1: {
            full: string | null;
            workspace: string | null;
        };
    };
}

export interface FilesResponse {
    data: FileResponse[];
    pagination: PaginationMetadata;
}
