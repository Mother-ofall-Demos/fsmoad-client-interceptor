import type { WorkspacesResponse } from '../../models/index.ts';
import type { RequestServicePort } from '../../ports/request-service.port.ts';
import { HTTP_METHODS } from '../../types/http-methods.type.ts';
import type { RequestInterceptorService } from '../request-interceptor.service.ts';
import { BaseRequestService } from './base.service.ts';

type WorkspacesCalls = {
    get: () => Promise<WorkspacesResponse>;
};

export class WorkspacesRequestService
    extends BaseRequestService
    implements RequestServicePort<WorkspacesCalls>
{
    private readonly _requestsInterceptorService: RequestInterceptorService;

    constructor({
        requestsInterceptorService,
    }: {
        requestsInterceptorService: RequestInterceptorService;
    }) {
        super({ routesPrefix: '/workspaces' });
        this._requestsInterceptorService = requestsInterceptorService;
    }

    public get calls(): WorkspacesCalls {
        return {
            get: this._getAllWorkspaces.bind(this),
        };
    }

    private async _getAllWorkspaces(): Promise<WorkspacesResponse> {
        const response = await this._requestsInterceptorService.request(
            this._buildUrl(HTTP_METHODS.GET, '1', ''),
        );

        if (!response.ok) {
            throw await this._buildApiError(response);
        }

        return (await response.json()) as WorkspacesResponse;
    }
}
