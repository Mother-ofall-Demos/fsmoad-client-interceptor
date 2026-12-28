export interface GetUploadPartRequest {
    path: {
        uploadId: string;
        /** The part UUID or its positive integer part sign. */
        partIdentifier: string | number;
    };
}
