import type { UploadStatus } from '../../../types/uploads/index.ts';

export interface GetUploadsRequestQuery {
    page?: number;
    limit?: number;
    /** Sort fields in priority order, for example createdAt:DESC,id:ASC. */
    order?: string;
    q?: string;
    workspaceId?: string;
    namespace?: string;
    mimeType?: string;
    extension?: string;
    /** Defaults to created when omitted. */
    status?: UploadStatus;
}

export interface GetUploadsRequest {
    query?: GetUploadsRequestQuery;
}
