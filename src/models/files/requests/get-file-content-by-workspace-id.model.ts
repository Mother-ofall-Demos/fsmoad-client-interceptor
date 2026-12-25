import type {
    GetFileContentRequestHeaders,
    GetFileContentRequestQuery,
} from './get-file-content.model.ts';

export type GetFileContentByWorkspaceIdRequest = {
    path: {
        workspaceId: string;
        fileId: string;
    };
    query?: GetFileContentRequestQuery;
    headers?: GetFileContentRequestHeaders;
};
