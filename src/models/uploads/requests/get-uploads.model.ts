import type { UploadStatus } from '../../../types/uploads/index.ts';

export type GetUploadsRequestQuery = {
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
};

export type GetUploadsRequest = {
    query?: GetUploadsRequestQuery;
};
