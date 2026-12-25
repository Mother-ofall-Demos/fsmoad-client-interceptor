export type UpdateWorkspaceNameRequestBody = {
    name: string;
};

export type UpdateWorkspaceNameRequestQuery = {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigure?: boolean;
};

export type UpdateWorkspaceNameRequest = {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceNameRequestBody;
    query?: UpdateWorkspaceNameRequestQuery;
};
