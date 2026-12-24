# Repository guide

This guide applies to the whole library. Follow the conventions in nearby files and keep changes
focused on the requested behavior.

## Project and commands

`@mother-ofall-demos/fsmoad-client-interceptor` is an ESM TypeScript client for the FSMOAD files-api.
Use Node.js 24 for development (`.nvmrc`), while preserving the package's Node.js 18+ compatibility
and browser support.
The build emits JavaScript, declarations, and source maps into the ignored `dist/` directory.
Make implementation changes in `src/`; regenerate build output through the build script.

Use the scripts in `package.json` as the source of truth for commands:

| Command          | Purpose                                             |
| ---------------- | --------------------------------------------------- |
| `npm ci`         | Install dependencies from the lockfile when needed. |
| `npm run tsc`    | Check TypeScript without emitting files.            |
| `npm run lint`   | Run ESLint with zero warnings allowed.              |
| `npm run format` | Check formatting with Prettier.                     |
| `npm run check`  | Run TypeScript, lint, and formatting checks.        |
| `npm run build`  | Clean and compile the library into `dist/`.         |
| `npm run dev`    | Compile and watch for source changes.               |

## Source layout

- `src/api/client.service.ts`: client configuration, service construction, and exposed API groups.
- `src/api/request-interceptor.service.ts`: shared fetch transport, authentication, timeout,
  parameter encoding, headers, and body serialization.
- `src/api/requests/`: resource services and `BaseRequestService`.
- `src/ports/`: shared service contracts such as `RequestServicePort<TCalls>`.
- `src/models/<resource>/requests/` and `responses/`: endpoint request and response declarations.
- `src/types/<resource>/`: resource constants and their derived types.
- `src/errors/`: error classes, error-name constants, and their exports.
- `src/index.ts` and `src/fsmoad.ts`: package exports and the `Fsmoad` namespace.

Use `uploads.service.ts`, `files.service.ts`, and their corresponding models as examples for new
endpoint wrappers. The files service also demonstrates binary responses and multipart uploads.

## TypeScript and formatting

- Follow `.editorconfig`, `.prettierrc.json`, and `eslint.config.js`: four-space indentation,
  single quotes, semicolons, trailing commas, a 100-character print width, and LF line endings.
- Use relative `.ts` import paths, including explicit `index.ts` barrel paths. The build rewrites
  relative import extensions for emitted ESM. Use `import type` and `export type` for types.
- Name files in kebab-case with the existing suffixes, such as `.service.ts`, `.model.ts`,
  `.type.ts`, and `.error.ts`. Keep barrel exports in `index.ts` files.
- Use PascalCase for classes, interfaces, and type aliases; camelCase for functions and variables;
  and SCREAMING_SNAKE_CASE for exported constant objects.
- Use explicit visibility for class fields and methods, underscore-prefixed private/protected
  members, and `readonly` for dependencies and configuration values that are assigned once. Follow
  the existing constructor injection pattern for request services.
- Give endpoint methods explicit `Promise<...>` return types. Keep strict typing and resolve
  unused declarations instead of weakening compiler or lint settings.
- Use `as const` objects with derived value-union types for enum-like values, as in
  `src/types/uploads/upload-status.type.ts`. `erasableSyntaxOnly` rules out native TypeScript
  enums and constructor parameter properties.
- Keep comments and JSDoc focused on defaults, constraints, or behavior that callers need to know.

## Request services

Check the API schema before adding or changing an endpoint. The local OpenAPI document is available
at `http://localhost:8080/documentation/json` when the backend is running; a supplied schema can also
serve as the contract. Verify required parameters, body media types, response shapes, and statuses.
Implement the requested endpoints and preserve existing call signatures.

- Extend `BaseRequestService`, implement `RequestServicePort<ResourceCalls>`, and expose a typed
  `public get calls()` getter. Set the resource prefix in `super({ routesPrefix: ... })`.
- Build routes through `_buildUrl(HTTP_METHODS.POST, '1', '/:uploadId/complete')`, using the actual
  method and relative path. Unversioned routes use `undefined` for the version.
- Send requests through the injected `RequestInterceptorService`. Keep path placeholders in the
  route and pass their values through `params.path`; the interceptor handles component encoding
  and missing parameters. It also serializes query values, preserving `false` and `0`.
- Keep authentication, timeouts, and serialization in the shared interceptor. Resource services
  handle endpoint-specific body preparation, status handling, and response decoding.
- Bind exposed methods to the service instance. When extending a callable group such as `get()`,
  `get.byId()`, or `post()`, use `Object.assign` to attach submethods while preserving the callable
  function. Follow examples such as `uploads.post.complete` and `files.get.byId.content`.
- Honor documented special statuses before the usual `!response.ok` error check. Existing examples
  include `304` returning `undefined` for unchanged files and `503` carrying a health response.
- For ordinary JSON API errors, throw `await this._buildApiError(response)` so the status, error,
  message, and request ID remain available through `ApiResponseError`.
- For HEAD failures, use `_buildApiError(response, { readBody: false })`. HEAD responses have no
  body, so errors must come from the HTTP status and headers.
- Parse successful JSON responses into their declared response type. Return `void` for documented
  empty `204` responses. Return the native, unread `Response` for downloads and HEAD requests so
  callers retain access to streams and headers.
- Preserve raw upload bytes and typed-array slice boundaries. Reuse the existing Blob/buffer
  normalization patterns for browser and Node.js inputs. Raw binary requests use
  `application/octet-stream`; let fetch set the multipart boundary for `FormData`.
- Register new resource services in `FsmoadApiClient` using the existing service construction and
  `Service['calls']` typing pattern. Maintain its API-key, browser, and HTTPS configuration checks.

## Models and public exports

- Use type aliases for endpoint request objects and unions, and interfaces for response object
  shapes, following neighboring declarations. Name them descriptively, such as
  `CompleteUploadSessionRequest` or `UploadChunkResponse`.
- Group inputs under `path`, `query`, `headers`, and `body`. Mark required inputs as required and
  expose separate `RequestBody`, `RequestQuery`, and `RequestHeaders` types when useful.
- Match API field names, optionality, nullability, and enum casing, including the file status
  `'READY'`. Keep timestamps and decimal-string byte counts, offsets, and row versions as strings
  where the API returns them, preserving precision.
- Reuse `JsonValue`, `PaginationMetadata`, existing resource models, and shared body/query types.
  Reuse an existing response type when the schema matches; upload completion returns `FileResponse`.
- Put resource status values and derived types under `src/types/<resource>/`, then expose them
  through the relevant type barrels.
- Wire new public models through the resource request/response barrel, `src/models/index.ts`,
  `src/fsmoad.ts`, and `src/index.ts`. Resource barrels use short aliases such as
  `CompleteUploadSession`; `Fsmoad` exposes the full unprefixed type name; direct package exports
  use aliases such as `FsmoadCompleteUploadSessionRequest`. Export public constants with the
  existing `FSMOAD_` prefix at the package root and their original names in `Fsmoad`.
- Follow the existing error class and constant export chain when adding a public error.

## Verification

Run `npm run check` and `npm run build` for TypeScript or API changes. For Markdown-only changes,
run the formatting check. Review the final diff and run `git diff --check`.

CI reuses `.github/workflows/checks.yml` to check, build, and install the packed package in a clean
consumer. It verifies ESM imports on Node.js 24 and 18.0.0, plus TypeScript resolution for NodeNext
and browser bundlers. Release checks disable npm caching and retain the verified tarball for the
publish job. Keep Husky and Concurrently as development dependencies; the library has no runtime
dependencies. Follow `DEPLOYMENT.md` for first-time npm setup and stable, unprefixed version tags
from `master`. Publishing uses the `npm` GitHub environment and npm trusted publishing.

There is currently no configured test runner or test script. For request behavior changes, use
focused checks with mocked fetch where useful: verify method, URL, encoded parameters, headers,
body bytes, response handling, API errors, and affected existing callable methods. Use synthetic
credentials and fixtures, and distinguish mocked verification from live API verification when
reporting results. Keep validation proportional to the change.
