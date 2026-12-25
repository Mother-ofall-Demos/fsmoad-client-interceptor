export type DeleteWorkspaceByIdRequestBody = {
    /** Permanently delete the workspace's files when true. */
    force: boolean;
    /** Destination workspace for files when force is false. */
    moveFilesTo?: string;
    /** Resolve conflicting file names with a numeric suffix. Defaults to false. */
    autoConfigureConflictedFilenames?: boolean;
};

export type DeleteWorkspaceByIdRequest = {
    path: {
        workspaceId: string;
    };
    body: DeleteWorkspaceByIdRequestBody;
};
