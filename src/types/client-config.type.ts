export interface ApiClientConfig {
    /**
     * The API key used for authenticating requests to the FSMOAD API.
     *
     * You should use the application's API key for authentication.
     *
     * DON'T use admin API KEYS for this client.
     */
    apiKey: string;
    baseUrl: string;

    /**
     * The timeout for API requests in milliseconds.
     *
     * Defaults to 10000 (10 seconds) if not specified.
     */
    timeoutMs?: number;

    /**
     * Define if the client should be used in a browser environment.
     *
     * This is not suggested because it may leak the api key to the
     * client-side (browser) environment.
     *
     * Defaults to false.
     */
    useInBrowser?: boolean;

    /**
     * Define if the client should use HTTPS for requests.
     *
     * Defaults to true.
     */
    useHttps?: boolean;
}
