export interface UpdateFileWorkspaceRequestBody {
    currentWorkspace: string;
    newWorkspace: string;
}

export interface UpdateFileWorkspaceRequest {
    path: {
        fileId: string;
    };
    body: UpdateFileWorkspaceRequestBody;
}
