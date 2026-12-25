export type CreateWorkspaceRequestBody = {
    title: string;
    description: string;
    name?: string | null;
    slug?: string | null;
};

export type CreateWorkspaceRequestQuery = {
    /** Add a numeric suffix to a duplicate name instead of returning a conflict. */
    autoGenerateName?: boolean;
    /** Add a numeric suffix to a duplicate slug instead of returning a conflict. */
    autoGenerateSlug?: boolean;
};

export type CreateWorkspaceRequest = {
    body: CreateWorkspaceRequestBody;
    query?: CreateWorkspaceRequestQuery;
};
