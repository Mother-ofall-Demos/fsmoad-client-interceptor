export const FILE_STATUSES = {
    PENDING: 'pending',
    PROCESSING: 'processing',
    READY: 'READY',
    FAILED: 'failed',
    DELETED: 'deleted',
} as const;

export type FileStatus = (typeof FILE_STATUSES)[keyof typeof FILE_STATUSES];
