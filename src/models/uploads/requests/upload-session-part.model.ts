/** Raw part bytes, accepting browser and Node.js Blob/File objects and binary buffers. */
export type UploadSessionPartRequestBody = Pick<Blob, 'arrayBuffer'> | BufferSource;

export interface UploadSessionPartRequestHeaders {
    /** Initial byte of the part as a nonnegative decimal integer; use '0' for the first part. */
    'upload-offset': string;
}

export interface UploadSessionPartRequestQuery {
    /**
     * Retry failed parts and replace conflicting staging for incomplete parts.
     * Completed parts accept identical bytes only. Defaults to false.
     */
    retryFailureAttempt?: boolean;
}

export interface UploadSessionPartRequest {
    path: {
        uploadId: string;
    };
    /** Complete bytes of the part's range, at most 5 MiB. Sent as application/octet-stream. */
    body: UploadSessionPartRequestBody;
    headers: UploadSessionPartRequestHeaders;
    query?: UploadSessionPartRequestQuery;
}
