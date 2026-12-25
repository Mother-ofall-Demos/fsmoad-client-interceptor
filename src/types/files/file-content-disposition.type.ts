export const FILE_CONTENT_DISPOSITIONS = {
    ATTACHMENT: 'attachment',
    INLINE: 'inline',
} as const;

export type FileContentDisposition =
    (typeof FILE_CONTENT_DISPOSITIONS)[keyof typeof FILE_CONTENT_DISPOSITIONS];
