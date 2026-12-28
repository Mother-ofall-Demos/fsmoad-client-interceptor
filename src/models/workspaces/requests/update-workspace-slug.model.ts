export interface UpdateWorkspaceSlugRequestBody {
    slug: string;
}

export interface UpdateWorkspaceSlugRequestQuery {
    /** Retry a duplicate slug with a suffix of four digits. Defaults to false. */
    autoConfigure?: boolean;
}

export interface UpdateWorkspaceSlugRequest {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceSlugRequestBody;
    query?: UpdateWorkspaceSlugRequestQuery;
}
