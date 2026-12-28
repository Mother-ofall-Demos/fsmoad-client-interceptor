import type {
    GetFileContentRequestHeaders,
    GetFileContentRequestQuery,
} from './get-file-content.model.ts';

export interface GetFileContentByWorkspaceSlugRequest {
    path: {
        workspaceSlug: string;
        /** Omit to search across namespaces. Multiple matches return a conflict. */
        namespace?: string;
        fileName: string;
        extension: string;
    };
    query?: GetFileContentRequestQuery;
    headers?: GetFileContentRequestHeaders;
}
