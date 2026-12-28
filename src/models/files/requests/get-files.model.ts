import type { FileStatus } from '../../../types/files/index.ts';

export interface GetFilesRequestQuery {
    page?: number;
    limit?: number;
    /** Sort fields in priority order, for example createdAt:DESC,id:ASC. */
    order?: string;
    q?: string;
    workspaceId?: string;
    namespace?: string;
    mimeType?: string;
    extension?: string;
    /** Defaults to READY when omitted. */
    status?: FileStatus;
}

export interface GetFilesRequest {
    query?: GetFilesRequestQuery;
}
