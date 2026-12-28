export interface UpdateWorkspaceNameRequestBody {
    name: string;
}

export interface UpdateWorkspaceNameRequestQuery {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigure?: boolean;
}

export interface UpdateWorkspaceNameRequest {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceNameRequestBody;
    query?: UpdateWorkspaceNameRequestQuery;
}
