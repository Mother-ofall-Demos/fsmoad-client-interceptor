import type { JsonValue } from '../../json-value.model.ts';

/** Each application may have up to 16 outstanding sessions, including empty uploads. */
export type CreateUploadSessionRequestBody = {
    workspaceId: string;
    name: string;
    namespace: string;
    mimeType: string;
    /** Use a decimal string for exact large values. */
    totalSizeBytes: number | string;
    /** Defaults to an empty object when omitted. */
    metadata?: Record<string, JsonValue>;
};

export type CreateUploadSessionRequestQuery = {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
};

export type CreateUploadSessionRequest = {
    body: CreateUploadSessionRequestBody;
    query?: CreateUploadSessionRequestQuery;
};
