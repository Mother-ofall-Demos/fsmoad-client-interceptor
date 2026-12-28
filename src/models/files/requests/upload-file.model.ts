/** Blob/File members shared by browser and Node.js implementations. */
interface UploadFileBlob extends Pick<Blob, 'arrayBuffer' | 'type'> {
    readonly name?: string;
}

export interface UploadFileMultipartRequestBody {
    file: UploadFileBlob;
    workspaceId: string;
    name: string;
    namespace: string;
}

export type UploadFileBinaryRequestBody = UploadFileBlob | BufferSource;

export interface UploadFileRequestHeaders {
    'X-FSMOAD-workspace-id': string;
    'X-FSMOAD-name': string;
    'X-FSMOAD-namespace': string;
    'X-FSMOAD-mime-type': string;
}

export interface UploadFileRequestQuery {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
}

interface UploadFileMultipartRequest {
    body: UploadFileMultipartRequestBody;
    query?: UploadFileRequestQuery;
}

interface UploadFileBinaryRequest {
    body: UploadFileBinaryRequestBody;
    headers: UploadFileRequestHeaders;
    query?: UploadFileRequestQuery;
}

export type UploadFileRequest = UploadFileMultipartRequest | UploadFileBinaryRequest;
