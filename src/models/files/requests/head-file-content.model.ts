import type { GetFileContentRequestQuery as HeadFileContentRequestQuery } from './get-file-content.model.ts';

export type { HeadFileContentRequestQuery };

export interface HeadFileContentRequest {
    path: {
        fileId: string;
    };
    query?: HeadFileContentRequestQuery;
}
