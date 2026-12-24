import type { FileResponse } from './files.model.ts';

/** Updated file metadata, or undefined for a 304 response when nothing changes. */
export type UpdateFileWorkspaceResponse = FileResponse | undefined;
