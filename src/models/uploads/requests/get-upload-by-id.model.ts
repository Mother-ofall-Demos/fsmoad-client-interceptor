export interface GetUploadByIdRequestQuery {
    /** Page of 100 parts ordered by part number. Defaults to 1. */
    page?: number;
}

export interface GetUploadByIdRequest {
    path: {
        uploadId: string;
    };
    query?: GetUploadByIdRequestQuery;
}
