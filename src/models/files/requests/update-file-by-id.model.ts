import type { JsonValue } from '../../json-value.model.ts';

interface UpdateFileByIdFields {
    name: string;
    namespace: string;
    /** Replaces the stored metadata object when provided. */
    metadata: Record<string, JsonValue>;
}

/** Provide at least one field to update. */
export type UpdateFileByIdRequestBody = Partial<UpdateFileByIdFields> &
    (
        | Pick<UpdateFileByIdFields, 'name'>
        | Pick<UpdateFileByIdFields, 'namespace'>
        | Pick<UpdateFileByIdFields, 'metadata'>
    );

export interface UpdateFileByIdRequestQuery {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
}

export interface UpdateFileByIdRequest {
    path: {
        fileId: string;
    };
    body: UpdateFileByIdRequestBody;
    query?: UpdateFileByIdRequestQuery;
}
