/** Blob/File members shared by browser and Node.js implementations. */
type UploadFileBlob = Pick<Blob, 'arrayBuffer' | 'type'> & {
    readonly name?: string;
};

export type UploadFileMultipartRequestBody = {
    file: UploadFileBlob;
    workspaceId: string;
    name: string;
    namespace: string;
};

export type UploadFileBinaryRequestBody = UploadFileBlob | BufferSource;

export type UploadFileRequestHeaders = {
    'X-FSMOAD-workspace-id': string;
    'X-FSMOAD-name': string;
    'X-FSMOAD-namespace': string;
    'X-FSMOAD-mime-type': string;
};

export type UploadFileRequestQuery = {
    /** Retry a duplicate name with a suffix of four digits. Defaults to false. */
    autoConfigName?: boolean;
};

export type UploadFileRequest =
    | {
          body: UploadFileMultipartRequestBody;
          query?: UploadFileRequestQuery;
      }
    | {
          body: UploadFileBinaryRequestBody;
          headers: UploadFileRequestHeaders;
          query?: UploadFileRequestQuery;
      };
