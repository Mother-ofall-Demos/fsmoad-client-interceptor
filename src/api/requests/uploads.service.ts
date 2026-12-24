import type { RequestServicePort } from '../../ports/request-service.port.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type UploadsCalls = Record<string, never>;

export class UploadsRequestService
    extends BaseRequestService
    implements RequestServicePort<UploadsCalls>
{
    protected readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/uploads' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): UploadsCalls {
        return {};
    }
}
