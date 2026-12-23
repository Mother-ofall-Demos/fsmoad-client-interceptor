export type UpdateWorkspaceSlugRequestBody = {
    slug: string;
};

export type UpdateWorkspaceSlugRequestQuery = {
    /** Retry a duplicate slug with a suffix of four digits. Defaults to false. */
    autoConfigure?: boolean;
};

export type UpdateWorkspaceSlugRequest = {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceSlugRequestBody;
    query?: UpdateWorkspaceSlugRequestQuery;
};
