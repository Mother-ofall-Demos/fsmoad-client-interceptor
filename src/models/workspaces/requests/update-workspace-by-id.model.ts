export type UpdateWorkspaceByIdRequestBody = {
    title: string;
    description: string;
    name: string;
    slug: string;
};

export type UpdateWorkspaceByIdRequest = {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceByIdRequestBody;
};
