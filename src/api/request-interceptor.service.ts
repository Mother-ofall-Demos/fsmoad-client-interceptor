import {
    InvalidRequestUrlError,
    MissingPathParameterError,
    UnsupportedHttpMethodError,
} from '../errors/exceptions/index.ts';
import type { RequestParams } from '../models/request-params.model.ts';
import { HTTP_METHODS, type HttpMethod } from '../types/http-methods.type.ts';
import type { RequestUrl } from '../types/request-url.type.ts';

export class RequestInterceptorService {
    private readonly _apiKey: string;
    private readonly _baseUrl: string;
    private readonly _timeoutMs: number;

    constructor(apiKey: string, baseUrl: string, timeoutMs: number) {
        this._apiKey = apiKey;
        this._baseUrl = baseUrl;
        this._timeoutMs = timeoutMs;
    }

    /** Sends a request and returns its response for the caller to read. */
    public request(requestUrl: RequestUrl, params?: RequestParams): Promise<Response> {
        const separatorIndex = requestUrl.indexOf(' ');
        const method = requestUrl.slice(0, separatorIndex) as HttpMethod;
        const url = requestUrl.slice(separatorIndex + 1).trim();

        if (separatorIndex === -1 || !url) {
            throw new InvalidRequestUrlError();
        }

        return this._processRequest(method, url, params);
    }

    private _processRequest(
        method: HttpMethod,
        url: string,
        params?: RequestParams,
    ): Promise<Response> {
        switch (method) {
            case HTTP_METHODS.GET:
                return this._get(url, params);
            case HTTP_METHODS.POST:
                return this._post(url, params);
            case HTTP_METHODS.PUT:
                return this._put(url, params);
            case HTTP_METHODS.DELETE:
                return this._delete(url, params);
            case HTTP_METHODS.PATCH:
                return this._patch(url, params);
            case HTTP_METHODS.HEAD:
                return this._head(url, params);
            default:
                throw new UnsupportedHttpMethodError(method);
        }
    }

    private _get(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.GET, url, params);
    }

    private _post(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.POST, url, params);
    }

    private _put(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.PUT, url, params);
    }

    private _delete(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.DELETE, url, params);
    }

    private _patch(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.PATCH, url, params);
    }

    private _head(url: string, params?: RequestParams): Promise<Response> {
        return this._sendRequest(HTTP_METHODS.HEAD, url, params);
    }

    private _sendRequest(
        method: HttpMethod,
        url: string,
        params?: RequestParams,
    ): Promise<Response> {
        const headers = new Headers({ Authorization: `Bearer ${this._apiKey}` });
        for (const [name, value] of Object.entries(params?.headers ?? {})) {
            if (value !== undefined && value !== null) {
                headers.set(name, String(value));
            }
        }

        let body: BodyInit | undefined;
        if (
            method !== HTTP_METHODS.GET &&
            method !== HTTP_METHODS.HEAD &&
            params?.body !== undefined
        ) {
            if (params.body instanceof FormData) {
                body = params.body;
            } else if (this._isBinaryBody(params.body)) {
                body = params.body;
                if (!headers.has('Content-Type')) {
                    headers.set('Content-Type', 'application/octet-stream');
                }
            } else {
                body = JSON.stringify(params.body);
                if (!headers.has('Content-Type')) {
                    headers.set('Content-Type', 'application/json');
                }
            }
        }

        return fetch(this._buildUrl(url, params), {
            method,
            headers,
            body,
            signal: AbortSignal.timeout(this._timeoutMs),
        });
    }

    private _isBinaryBody(body: object): body is Blob | BufferSource {
        return body instanceof Blob || body instanceof ArrayBuffer || ArrayBuffer.isView(body);
    }

    private _buildUrl(url: string, params?: RequestParams): URL {
        const requestUrl = new URL(
            `${this._baseUrl.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`,
        );
        requestUrl.pathname = requestUrl.pathname.replace(
            /([/.]):([A-Za-z_]\w*)(?=[/.]|$)/g,
            (_placeholder, prefix: string, name: string) => {
                const value = params?.path?.[name];
                if (
                    !Object.hasOwn(params?.path ?? {}, name) ||
                    value === undefined ||
                    value === null
                ) {
                    throw new MissingPathParameterError(name);
                }

                return `${prefix}${encodeURIComponent(String(value))}`;
            },
        );

        for (const [name, value] of Object.entries(params?.query ?? {})) {
            if (value === undefined || value === null) continue;

            requestUrl.searchParams.delete(name);
            for (const item of Array.isArray(value) ? value : [value]) {
                if (item !== undefined && item !== null) {
                    requestUrl.searchParams.append(name, String(item));
                }
            }
        }

        return requestUrl;
    }
}
