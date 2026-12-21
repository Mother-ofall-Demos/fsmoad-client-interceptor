export class RequestInterceptorService {
    private readonly _apiKey: string;
    private readonly _baseUrl: string;
    private readonly _timeoutMs: number;

    constructor(apiKey: string, baseUrl: string, timeoutMs: number) {
        this._apiKey = apiKey;
        this._baseUrl = baseUrl;
        this._timeoutMs = timeoutMs;
    }
}
