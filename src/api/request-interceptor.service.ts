import type { RequestParams } from '../models/request-params.model.ts';
import type { HttpMethod } from '../types/http-methods.type.ts';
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

    public async request(requestUrl: RequestUrl, params?: RequestParams) {}

    private async _processRequest(method: HttpMethod, url: string, params?: RequestParams) {}
}
