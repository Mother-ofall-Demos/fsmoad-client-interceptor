import type { GetFileContentRequestQuery } from './get-file-content.model.ts';

export type HeadFileContentRequestQuery = GetFileContentRequestQuery;

export type HeadFileContentRequest = {
    path: {
        fileId: string;
    };
    query?: HeadFileContentRequestQuery;
};
