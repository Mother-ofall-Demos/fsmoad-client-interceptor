import type { HealthResponse } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/index.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type HealthCalls = {
    get: {
        live: () => Promise<HealthResponse>;
        ready: () => Promise<HealthResponse>;
    };
};

export class HealthRequestsService
    extends BaseRequestService
    implements RequestServicePort<HealthCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/health' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): HealthCalls {
        return {
            get: {
                live: this._getHealth.bind(this, '/live'),
                ready: this._getHealth.bind(this, '/ready'),
            },
        };
    }

    private async _getHealth(path: '/live' | '/ready'): Promise<HealthResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, undefined, path),
        );

        if (response.status !== 200 && response.status !== 503) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as HealthResponse;
    }
}
