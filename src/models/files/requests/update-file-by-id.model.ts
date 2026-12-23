import type { JsonValue } from '../../json-value.model.ts';

type UpdateFileByIdFields = {
    name: string;
    namespace: string;
    /** Replaces the stored metadata object when provided. */
    metadata: Record<string, JsonValue>;
};

/** Provide at least one field to update. */
export type UpdateFileByIdRequestBody = Partial<UpdateFileByIdFields> &
    (
        | Pick<UpdateFileByIdFields, 'name'>
        | Pick<UpdateFileByIdFields, 'namespace'>
        | Pick<UpdateFileByIdFields, 'metadata'>
    );

export type UpdateFileByIdRequestQuery = {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
};

export type UpdateFileByIdRequest = {
    path: {
        fileId: string;
    };
    body: UpdateFileByIdRequestBody;
    query?: UpdateFileByIdRequestQuery;
};
