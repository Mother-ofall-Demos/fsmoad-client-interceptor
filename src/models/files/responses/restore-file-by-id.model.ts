import type { FileResponse } from './files.model.ts';

/** Restored file metadata, or undefined for a 304 response when nothing needs restoring. */
export type RestoreFileByIdResponse = FileResponse | undefined;
