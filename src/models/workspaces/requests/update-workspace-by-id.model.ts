export interface UpdateWorkspaceByIdRequestBody {
    title: string;
    description: string;
    name: string;
    slug: string;
}

export interface UpdateWorkspaceByIdRequest {
    path: {
        workspaceId: string;
    };
    body: UpdateWorkspaceByIdRequestBody;
}
