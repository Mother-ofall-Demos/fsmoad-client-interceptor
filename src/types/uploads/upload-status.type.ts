export const UPLOAD_STATUSES = {
    CREATED: 'created',
    UPLOADING: 'uploading',
    COMMITTING: 'committing',
    COMPLETED: 'completed',
    ABORTED: 'aborted',
    EXPIRED: 'expired',
    FAILED: 'failed',
} as const;

export type UploadStatus = (typeof UPLOAD_STATUSES)[keyof typeof UPLOAD_STATUSES];
