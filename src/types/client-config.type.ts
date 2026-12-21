export interface ApiClientConfig {
    apiKey: string;
    baseUrl: string;
    timeoutMs: number;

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
