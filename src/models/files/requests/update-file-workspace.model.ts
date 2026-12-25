export type UpdateFileWorkspaceRequestBody = {
    currentWorkspace: string;
    newWorkspace: string;
};

export type UpdateFileWorkspaceRequest = {
    path: {
        fileId: string;
    };
    body: UpdateFileWorkspaceRequestBody;
};
