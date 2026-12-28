export interface DeleteWorkspaceByIdRequestBody {
    /** Permanently delete the workspace's files when true. */
    force: boolean;
    /** Required when force is false. */
    moveFilesTo?: string;
    /** Resolve conflicting file names with a four-digit suffix. Defaults to false. */
    autoConfigureConflictedFilenames?: boolean;
}

/** Any upload session referencing the workspace blocks deletion, including completed or aborted sessions. */
export interface DeleteWorkspaceByIdRequest {
    path: {
        workspaceId: string;
    };
    body: DeleteWorkspaceByIdRequestBody;
}
