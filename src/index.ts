/**
 * Public entry point for the FSMOAD files-api client.
 * Export client functions, interceptors, and API declarations from this module.
 */
export * as Fsmoad from './fsmoad.ts';

/**
 * Export directly the FSMOAD API client.
 */
export { FsmoadApiClient } from './api/client.service.ts';
export type { ApiClientConfig as FsmoadApiClientConfig } from './types/index.ts';

/**
 * Export error constants and exception classes.
 */
export { FSMOAD_BROWSER_ENVIRONMENT_ERROR_NAME } from './errors/constants/index.ts';
export { BrowserEnvironmentError as FsmoadBrowserEnvironmentError } from './errors/exceptions/index.ts';
export { FSMOAD_MISSING_API_CLIENT_CONFIG_ERROR_NAME } from './errors/constants/index.ts';
export { MissingApiClientConfigError as FsmoadMissingApiClientConfigError } from './errors/exceptions/index.ts';
export { FSMOAD_ADMIN_RESTRICTED_API_KEY_ERROR_NAME } from './errors/constants/index.ts';
export { AdminRestrictedApiKeyError as FsmoadAdminRestrictedApiKeyError } from './errors/exceptions/index.ts';
export { FSMOAD_NOT_HTTPS_ERROR_NAME } from './errors/constants/index.ts';
export { NotHttpsError as FsmoadNotHttpsError } from './errors/exceptions/index.ts';
