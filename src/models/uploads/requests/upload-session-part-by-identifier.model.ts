import type {
    UploadSessionPartRequestBody,
    UploadSessionPartRequestQuery,
} from './upload-session-part.model.ts';

export interface UploadSessionPartByIdentifierRequest {
    path: {
        uploadId: string;
        /** The part UUID or its positive integer part sign. */
        partIdentifier: string | number;
    };
    /** Complete bytes of the part's range, at most 5 MiB. Sent as application/octet-stream. */
    body: UploadSessionPartRequestBody;
    query?: UploadSessionPartRequestQuery;
}
