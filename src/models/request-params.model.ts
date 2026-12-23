export interface RequestParams {
    query?: Record<string, unknown>;
    path?: Record<string, unknown>;
    headers?: Record<string, unknown>;
    body?: Record<string, unknown> | Blob | BufferSource | FormData;
}
