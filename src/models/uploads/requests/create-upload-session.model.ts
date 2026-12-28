import type { JsonValue } from '../../json-value.model.ts';

/** Each application may have up to 16 outstanding sessions, including empty uploads. */
export interface CreateUploadSessionRequestBody {
    workspaceId: string;
    name: string;
    namespace: string;
    mimeType: string;
    /** Use a decimal string for exact large values. */
    totalSizeBytes: number | string;
    /** Defaults to an empty object when omitted. */
    metadata?: Record<string, JsonValue>;
}

export interface CreateUploadSessionRequestQuery {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
}

export interface CreateUploadSessionRequest {
    body: CreateUploadSessionRequestBody;
    query?: CreateUploadSessionRequestQuery;
}
