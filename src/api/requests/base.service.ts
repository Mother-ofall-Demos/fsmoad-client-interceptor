import { ApiResponseError } from '../../errors/exceptions/index.ts';
import type { ApiErrorResponse } from '../../models/index.ts';
import type { HttpMethod } from '../../types/http-methods.type.ts';
import type { RequestUrl } from '../../types/request-url.type.ts';

export class BaseRequestService {
    private readonly _routesPrefix: string;

    constructor({ routesPrefix }: { routesPrefix: string }) {
        this._routesPrefix = routesPrefix;
    }

    protected _buildUrl(method: HttpMethod, version: '1' | undefined, path: string): RequestUrl {
        const versionPrefix = version === undefined ? '' : `/v${version}`;
        return `${method} ${versionPrefix}${this._routesPrefix}${path}`;
    }

    protected async _buildApiError(
        response: Response,
        { readBody = true }: { readBody?: boolean } = {},
    ): Promise<ApiResponseError> {
        if (!readBody) {
            return new ApiResponseError({
                statusCode: response.status,
                error: response.statusText || 'HTTP Error',
                message: `Request failed with status ${response.status}${
                    response.statusText ? ` (${response.statusText})` : ''
                }.`,
                requestId: response.headers.get('x-request-id') ?? '',
            });
        }

        const apiError = (await response.json()) as ApiErrorResponse;
        return new ApiResponseError(apiError);
    }
}
