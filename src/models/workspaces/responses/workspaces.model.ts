export interface WorkspaceResponse {
    title: string;
    description: string;
    name: string;
    slug: string;
    id: string;
    createdAt: string;
    updatedAt: string;
}

export type WorkspacesResponse = WorkspaceResponse[];
