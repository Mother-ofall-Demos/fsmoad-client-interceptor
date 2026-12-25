import type { FileContentDisposition } from '../../../types/files/index.ts';

export type HeadFileContentRequestQuery = {
    /** Defaults to attachment when omitted. */
    disposition?: FileContentDisposition;
    /** Starting byte offset for content reads of large files. */
    offset?: number;
};

export type HeadFileContentRequest = {
    path: {
        fileId: string;
    };
    query?: HeadFileContentRequestQuery;
};
