import type { RequestServicePort } from '../../ports/request-service.port.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type FilesCalls = Record<string, never>;

export class FilesRequestService
    extends BaseRequestService
    implements RequestServicePort<FilesCalls>
{
    protected readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/files' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): FilesCalls {
        return {};
    }
}
