import type { UploadChunkStatus } from '../../../types/uploads/index.ts';

export interface UploadChunkResponse {
    id: string;
    partSign: number;
    initialByte: string;
    lastByte: string;
    status: UploadChunkStatus;
    totalCommittedOffset: string;
    createdAt: string;
    completedAt: string | null;
}
