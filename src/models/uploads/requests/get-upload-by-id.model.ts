export type GetUploadByIdRequestQuery = {
    /** Page of 100 parts ordered by part number. Defaults to 1. */
    page?: number;
};

export type GetUploadByIdRequest = {
    path: {
        uploadId: string;
    };
    query?: GetUploadByIdRequestQuery;
};
