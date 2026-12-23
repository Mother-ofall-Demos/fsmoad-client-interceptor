import type {
    GetFileContentRequestHeaders,
    GetFileContentRequestQuery,
} from './get-file-content.model.ts';

export type GetFileContentByWorkspaceSlugRequest = {
    path: {
        workspaceSlug: string;
        namespace: string;
        fileName: string;
        extension: string;
    };
    query?: GetFileContentRequestQuery;
    headers?: GetFileContentRequestHeaders;
};
