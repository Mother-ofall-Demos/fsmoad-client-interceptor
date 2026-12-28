import type { FileContentDisposition } from '../../../types/files/index.ts';

export interface GetFileContentRequestQuery {
    /** Defaults to attachment when omitted. */
    disposition?: FileContentDisposition;
    /** Start a read of up to 5 MiB when no Range header is supplied. */
    offset?: number;
}

export interface GetFileContentRequestHeaders {
    /**
     * A single inclusive range such as bytes=0-1023, bytes=1024- or bytes=-512.
     * Takes precedence over offset. Files larger than 5 MiB require a range or offset.
     * The legacy forms 0-1023 and 0- are deprecated.
     */
    range?: string;
}

export interface GetFileContentRequest {
    path: {
        fileId: string;
    };
    query?: GetFileContentRequestQuery;
    headers?: GetFileContentRequestHeaders;
}
