import type { FileContentDisposition } from '../../../types/files/index.ts';

export type GetFileContentRequestQuery = {
    /** Defaults to attachment when omitted. */
    disposition?: FileContentDisposition;
    /** Starting byte offset for content reads of large files. */
    offset?: number;
};

export type GetFileContentRequestHeaders = {
    /**
     * Inclusive byte positions such as 0-1023 or 0-.
     * Required for files larger than 5 MiB.
     */
    range?: string;
};

export type GetFileContentRequest = {
    path: {
        fileId: string;
    };
    query?: GetFileContentRequestQuery;
    headers?: GetFileContentRequestHeaders;
};
