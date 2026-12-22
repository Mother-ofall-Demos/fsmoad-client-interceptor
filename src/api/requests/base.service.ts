import { ApiResponseError } from '../../errors/exceptions/index.ts';
import type { ApiErrorResponse } from '../../models/index.ts';
import type { HttpMethod } from '../../types/http-methods.type.ts';
import type { RequestUrl } from '../../types/request-url.type.ts';

export class BaseRequestService {
    private readonly _routesPrefix: string;

    constructor({ routesPrefix }: { routesPrefix: string }) {
        this._routesPrefix = routesPrefix;
    }

    protected _buildUrl(method: HttpMethod, version: '1', path: string): RequestUrl {
        return `${method} ${this._routesPrefix}/v${version}${path}`;
    }

    protected async _buildApiError(response: Response): Promise<ApiResponseError> {
        const apiError = (await response.json()) as ApiErrorResponse;
        return new ApiResponseError(apiError);
    }
}
