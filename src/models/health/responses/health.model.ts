export type HealthStatus = 'healthy' | 'degraded' | 'unhealthy';

export interface HealthComponent {
    status: HealthStatus;
}

export interface HealthResponse {
    status: HealthStatus;
    components: {
        api: HealthComponent;
        storage: {
            objects: HealthComponent;
            staging: HealthComponent;
        };
        database: HealthComponent;
    };
    timestamp: string;
}
