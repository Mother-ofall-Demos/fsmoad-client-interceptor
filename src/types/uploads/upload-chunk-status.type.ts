export const UPLOAD_CHUNK_STATUSES = {
    CREATED: 'created',
    UPLOADING: 'uploading',
    COMPLETED: 'completed',
    ABORTED: 'aborted',
    FAILED: 'failed',
} as const;

export type UploadChunkStatus = (typeof UPLOAD_CHUNK_STATUSES)[keyof typeof UPLOAD_CHUNK_STATUSES];
