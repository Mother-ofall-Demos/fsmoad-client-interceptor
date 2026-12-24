# fsmoad-client-interceptor

A TypeScript client for the FSMOAD API (files-api), using the Fetch API to manage workspaces,
upload and retrieve files, manage upload sessions and their parts, inspect application storage,
and check service health.

The library provides typed request parameters, typed JSON responses, application-key authentication,
request timeouts, path and query serialization, binary and multipart uploads, and API error classes.
File downloads and HEAD requests return native `Response` objects so callers can read headers and
consume the response body themselves.

See the [FSMOAD API Swagger / OpenAPI documentation](https://demo.api.fsmoad.com/documentation) for
the server's endpoint schemas and validation rules. The reference below describes the methods
exposed by this library.

## Contents

- [Installation](#installation)
- [Quick start](#quick-start)
- [Client configuration](#client-configuration)
- [Request and response conventions](#request-and-response-conventions)
- [Workspaces](#workspaces)
- [Files](#files)
- [Upload sessions](#upload-sessions)
- [Application storage](#application-storage)
- [Health checks](#health-checks)
- [Types, constants, and response models](#types-constants-and-response-models)
- [Error handling](#error-handling)
- [Development and packaging](#development-and-packaging)

## Installation

```sh
npm install fsmoad-client-interceptor
```

The package uses ECMAScript modules (ESM) and includes TypeScript declarations. Its declared Node.js
requirement is Node.js 18 or later. It uses native web APIs including `fetch`, `Headers`, `Response`,
`Blob`, `FormData`, and `AbortSignal.timeout`.

Browser use is available through the explicit `useInBrowser` option. An application API key used
in a browser is accessible to that browser's users; keep application keys in a trusted server
environment when they must remain private.

## Quick start

```ts
import { FsmoadApiClient } from 'fsmoad-client-interceptor';

const client = new FsmoadApiClient({
    apiKey: 'YOUR_APPLICATION_API_KEY',
    baseUrl: 'https://demo.api.fsmoad.com',
});

const workspaces = await client.v1.workspaces.get();
console.log(workspaces);
```

Use an application API key. The client rejects administrator keys.
Supply the API origin as `baseUrl`, without `/v1`; each method supplies its own API path.

The examples below reuse `client`. Replace placeholders such as `YOUR_WORKSPACE_UUID`,
`YOUR_FILE_UUID`, and `YOUR_UPLOAD_UUID` with IDs from your application. Examples illustrate
individual operations unless explicitly presented as one workflow.

## Client configuration

| Option         | Type      | Required | Default | Behavior                                                                               |
| -------------- | --------- | -------- | ------- | -------------------------------------------------------------------------------------- |
| `apiKey`       | `string`  | Yes      | —       | Application key sent as `Authorization: Bearer <apiKey>`.                              |
| `baseUrl`      | `string`  | Yes      | —       | Root API URL; version and resource paths are appended by the client.                   |
| `timeoutMs`    | `number`  | No       | `10000` | Timeout in milliseconds, passed to `AbortSignal.timeout`.                              |
| `useInBrowser` | `boolean` | No       | `false` | Must match whether a `window` object exists: `true` in a browser, `false` outside one. |
| `useHttps`     | `boolean` | No       | `true`  | Requires an HTTPS base URL when enabled. Setting it to `false` permits an HTTP URL.    |

For a local HTTP server:

```ts
const localClient = new FsmoadApiClient({
    apiKey: 'YOUR_APPLICATION_API_KEY',
    baseUrl: 'http://localhost:8080',
    useHttps: false,
    timeoutMs: 20000,
});
```

For a browser environment with the required native web APIs:

```ts
const browserClient = new FsmoadApiClient({
    apiKey: 'YOUR_APPLICATION_API_KEY',
    baseUrl: 'https://demo.api.fsmoad.com',
    useInBrowser: true,
});
```

`useHttps` validates the supplied URL; it does not change its protocol. Configuration checks run
during construction. The same application key and timeout apply to every method on the client,
including health requests.

## Request and response conventions

Methods accept one typed parameter object, using the following groups when applicable:

- `path`: route parameters, such as `{ fileId: 'YOUR_FILE_UUID' }`.
- `query`: filters, pagination, sorting, and endpoint options.
- `headers`: headers declared by that endpoint, such as `range` or `upload-offset`.
- `body`: a JSON object, binary bytes, or the typed fields used to construct a multipart upload.

The client encodes path values as individual URL components. Query values are serialized to strings;
`false` and `0` are retained, and `undefined` and `null` values are omitted. JSON bodies are serialized
with `Content-Type: application/json`. Binary uploads use `application/octet-stream`. For multipart
uploads, fetch supplies the `Content-Type` boundary.

All API methods return promises. The reference tables show the resolved value, using the model's
unprefixed name; direct package type exports use the `Fsmoad` prefix.

- JSON methods return parsed data with a declared TypeScript response type.
- Downloads and HEAD methods return the native, unread `Response`.
- Successful deletions return `undefined`, typed as `void`.
- File restoration and workspace movement return `undefined` for `304 Not Modified`.
- Health methods return their health payload for both `200` and `503`.

Types describe the API contract at compile time. The client does not perform runtime schema
validation of JSON responses. Each method sends one HTTP request; applications control pagination,
retry scheduling, part selection, upload completion, and consumption of download bodies.

## Workspaces

Workspaces group files within the authenticated application. A workspace contains `id`, `title`,
`description`, `name`, `slug`, `createdAt`, and `updatedAt`.

All method names in this table are relative to `client.v1.workspaces`.

| Method                    | HTTP endpoint                            | Resolved value        |
| ------------------------- | ---------------------------------------- | --------------------- |
| `get()`                   | `GET /v1/workspaces`                     | `WorkspaceResponse[]` |
| `get.byId(params)`        | `GET /v1/workspaces/:workspaceId`        | `WorkspaceResponse`   |
| `get.name.exists(params)` | `GET /v1/workspaces/name/exists`         | `{ exists: boolean }` |
| `get.slug.exists(params)` | `GET /v1/workspaces/slug/exists`         | `{ exists: boolean }` |
| `post(params)`            | `POST /v1/workspaces`                    | `WorkspaceResponse`   |
| `put(params)`             | `PUT /v1/workspaces/:workspaceId`        | `WorkspaceResponse`   |
| `patch.name(params)`      | `PATCH /v1/workspaces/:workspaceId/name` | `WorkspaceResponse`   |
| `patch.slug(params)`      | `PATCH /v1/workspaces/:workspaceId/slug` | `WorkspaceResponse`   |
| `delete(params)`          | `DELETE /v1/workspaces/:workspaceId`     | `void`                |

### Create, retrieve, and check availability

Creation requires `body.title` and `body.description`. `body.name` and `body.slug` are optional and
may be `null`. The optional `autoGenerateName` and `autoGenerateSlug` query flags let the API add
numeric suffixes when names or slugs conflict; both default to `false`.

```ts
const workspace = await client.v1.workspaces.post({
    body: {
        title: 'Documents',
        description: 'Application documents',
        name: 'documents',
        slug: 'documents',
    },
    query: { autoGenerateName: true, autoGenerateSlug: true },
});

const workspaceDetails = await client.v1.workspaces.get.byId({
    path: { workspaceId: workspace.id },
});

const nameAvailability = await client.v1.workspaces.get.name.exists({
    query: { name: 'documents' },
});
const slugAvailability = await client.v1.workspaces.get.slug.exists({
    query: { slug: 'documents' },
});
```

An `exists` value of `true` means that the name or slug is already present.

### Replace or update workspace details

`put` requires all four body fields: `title`, `description`, `name`, and `slug`.
The individual PATCH methods require only `name` or `slug`, respectively. Their optional
`query.autoConfigure` flag defaults to `false` and enables a four-digit suffix on conflicts.

```ts
await client.v1.workspaces.put({
    path: { workspaceId: 'YOUR_WORKSPACE_UUID' },
    body: {
        title: 'Reports',
        description: 'Application reports',
        name: 'reports',
        slug: 'reports',
    },
});

await client.v1.workspaces.patch.name({
    path: { workspaceId: 'YOUR_WORKSPACE_UUID' },
    body: { name: 'annual-reports' },
    query: { autoConfigure: true },
});

await client.v1.workspaces.patch.slug({
    path: { workspaceId: 'YOUR_WORKSPACE_UUID' },
    body: { slug: 'annual-reports' },
    query: { autoConfigure: true },
});
```

### Delete a workspace

Deletion requires a JSON body containing `force`. With `force: false`, supply `moveFilesTo` to move
the workspace's files into another workspace. The optional `autoConfigureConflictedFilenames` flag
defaults to `false` and lets the API resolve conflicting file names with a four-digit suffix.

```ts
await client.v1.workspaces.delete({
    path: { workspaceId: 'YOUR_WORKSPACE_UUID' },
    body: {
        force: false,
        moveFilesTo: 'DESTINATION_WORKSPACE_UUID',
        autoConfigureConflictedFilenames: true,
    },
});
```

Using `force: true` permanently deletes the workspace's files. Successful deletion returns no body.

## Files

The files API supports metadata queries, direct uploads, content retrieval, metadata updates,
workspace movement, soft deletion, and restoration.

All method names in this table are relative to `client.v1.files`.

| Method                                                         | HTTP endpoint                                                  | Resolved value                |
| -------------------------------------------------------------- | -------------------------------------------------------------- | ----------------------------- |
| `get(params?)`                                                 | `GET /v1/files`                                                | `FilesResponse`               |
| `get.byId(params)`                                             | `GET /v1/files/:fileId`                                        | `FileResponse`                |
| `post(params)`                                                 | `POST /v1/files`                                               | `FileResponse`                |
| `patch(params)`                                                | `PATCH /v1/files/:fileId`                                      | `FileResponse`                |
| `delete(params)`                                               | `DELETE /v1/files/:fileId`                                     | `void`                        |
| `post.restore(params)`                                         | `POST /v1/files/:fileId/restore`                               | `FileResponse` or `undefined` |
| `patch.workspace(params)`                                      | `PATCH /v1/files/:fileId/workspace`                            | `FileResponse` or `undefined` |
| `get.byId.content(params)`                                     | `GET /v1/files/:fileId/content`                                | `Response`                    |
| `head.byId.content(params)`                                    | `HEAD /v1/files/:fileId/content`                               | `Response`                    |
| `get.byWorkspaceId.content(params)`                            | `GET /v1/files/:workspaceId/:fileId`                           | `Response`                    |
| `get.byWorkspaceSlug.content(params)` with `path.namespace`    | `GET /v1/files/:workspaceSlug/:namespace/:fileName.:extension` | `Response`                    |
| `get.byWorkspaceSlug.content(params)` without `path.namespace` | `GET /v1/files/:workspaceSlug/:fileName.:extension`            | `Response`                    |

### List and filter metadata

Both `files.get()` and `uploads.get()` accept the following optional query fields:

| Field         | Type                 | Meaning                                                             |
| ------------- | -------------------- | ------------------------------------------------------------------- |
| `page`        | `number`             | Requested page.                                                     |
| `limit`       | `number`             | Requested number of records per page.                               |
| `order`       | `string`             | Sort fields in priority order, for example `createdAt:DESC,id:ASC`. |
| `q`           | `string`             | Search query forwarded to the API.                                  |
| `workspaceId` | `string`             | Workspace UUID filter.                                              |
| `namespace`   | `string`             | Namespace filter.                                                   |
| `mimeType`    | `string`             | MIME type filter.                                                   |
| `extension`   | `string`             | File extension filter.                                              |
| `status`      | Resource status type | File status for files, upload-session status for uploads.           |

The API's default file status filter is `READY`; its default upload-session status filter is `created`.

```ts
import { FSMOAD_FILE_STATUSES } from 'fsmoad-client-interceptor';

const files = await client.v1.files.get({
    query: {
        page: 1,
        limit: 25,
        order: 'createdAt:DESC,id:ASC',
        workspaceId: 'YOUR_WORKSPACE_UUID',
        status: FSMOAD_FILE_STATUSES.READY,
    },
});

console.log(files.data, files.pagination);

const fileDetails = await client.v1.files.get.byId({
    path: { fileId: 'YOUR_FILE_UUID' },
});
```

Paginated responses contain `data` and a `pagination` object with `page`, `limit`, `totalPages`,
`totalRecords`, `hasNext`, and `hasPrevious`. Workspace listing returns an array directly.

### Upload a file directly

For multipart upload, provide a Blob/File-compatible value with a MIME type alongside the required
workspace, name, and namespace. The client builds the `FormData` request.

```ts
const uploadedFile = await client.v1.files.post({
    body: {
        file: new Blob(['Example document'], { type: 'text/plain' }),
        workspaceId: 'YOUR_WORKSPACE_UUID',
        name: 'example-document',
        namespace: 'documents',
    },
    query: { autoConfigName: true },
});
```

For raw binary upload, provide a Blob/File-compatible value, an `ArrayBuffer`, or an array-buffer
view such as `Uint8Array`, `DataView`, or a Node.js `Buffer`, together with all four metadata headers:

```ts
const binaryFile = await client.v1.files.post({
    body: new TextEncoder().encode('Example document'),
    headers: {
        'X-FSMOAD-workspace-id': 'YOUR_WORKSPACE_UUID',
        'X-FSMOAD-name': 'example-document',
        'X-FSMOAD-namespace': 'documents',
        'X-FSMOAD-mime-type': 'text/plain',
    },
});
```

`query.autoConfigName` is optional, defaults to `false`, and allows a four-digit name suffix on
conflicts. The direct-upload request model accepts the file and its identifying fields; metadata
can be updated through `files.patch`.

### Read file content and headers

```ts
const content = await client.v1.files.get.byId.content({
    path: { fileId: 'YOUR_FILE_UUID' },
    query: { disposition: 'attachment' },
});

console.log(content.headers.get('Content-Type'));
console.log(content.headers.get('Content-Disposition'));
const bytes = new Uint8Array(await content.arrayBuffer());

const headersOnly = await client.v1.files.head.byId.content({
    path: { fileId: 'YOUR_FILE_UUID' },
});
console.log(headersOnly.headers.get('Content-Length'));
```

Download bodies remain unread until the caller consumes them. Use native `Response` methods such
as `arrayBuffer()`, `blob()`, or `text()`, or consume its `body` stream. HEAD requests return headers
without file bytes.

GET content methods also accept `headers.range` in the API's `initial-last` or `initial-` format,
for example `0-1023` or `0-`, without a `bytes=` prefix. A range is required for files larger than
5 MiB. An open-ended range selects up to 5 MiB, capped at the file end.

```ts
const rangeResponse = await client.v1.files.get.byId.content({
    path: { fileId: 'YOUR_FILE_UUID' },
    headers: { range: '0-1023' },
});
const rangeBytes = new Uint8Array(await rangeResponse.arrayBuffer());
```

Content GET methods and the content HEAD method accept `query.disposition` (`attachment` by default
or `inline`) and an optional numeric `query.offset` for large-file content reads. The HEAD request
model exposes these query options and the file ID.

Content can also be retrieved by workspace UUID or by a workspace's slug and file path:

```ts
const byWorkspace = await client.v1.files.get.byWorkspaceId.content({
    path: { workspaceId: 'YOUR_WORKSPACE_UUID', fileId: 'YOUR_FILE_UUID' },
});

const byPath = await client.v1.files.get.byWorkspaceSlug.content({
    path: {
        workspaceSlug: 'documents',
        namespace: 'reports',
        fileName: 'annual-report',
        extension: 'pdf',
    },
});
```

Omitting `namespace` from the slug lookup selects the shorter route and searches across workspace
namespaces. Multiple matching files produce a conflict. The same GET query and range options apply
to these content routes.

### Update, move, delete, and restore files

Metadata updates require at least one of `name`, `namespace`, or `metadata`. A supplied metadata
object replaces the stored metadata object. The optional `query.autoConfigName` flag controls name
conflict handling as described for direct uploads.

```ts
await client.v1.files.patch({
    path: { fileId: 'YOUR_FILE_UUID' },
    body: { name: 'revised-document', metadata: { reviewed: true } },
});

const movedFile = await client.v1.files.patch.workspace({
    path: { fileId: 'YOUR_FILE_UUID' },
    body: {
        currentWorkspace: 'CURRENT_WORKSPACE_UUID',
        newWorkspace: 'DESTINATION_WORKSPACE_UUID',
    },
});
```

Moving a file returns file metadata, or `undefined` for a `304` response when nothing changes.

```ts
await client.v1.files.delete({ path: { fileId: 'YOUR_FILE_UUID' } });

const restoredFile = await client.v1.files.post.restore({
    path: { fileId: 'YOUR_FILE_UUID' },
});
```

File deletion marks the file as deleted and returns no body. Restoration returns file metadata,
or `undefined` for a `304` response when no restoration is needed.

## Upload sessions

Upload sessions reserve space and let callers send a file as individual binary parts, inspect
progress, complete the upload to publish a file, or cancel the session and remove its staging parts.

All method names in this table are relative to `client.v1.uploads`.

| Method                  | HTTP endpoint                                     | Resolved value        |
| ----------------------- | ------------------------------------------------- | --------------------- |
| `get(params?)`          | `GET /v1/uploads`                                 | `UploadsResponse`     |
| `post(params)`          | `POST /v1/uploads`                                | `UploadResponse`      |
| `get.byId(params)`      | `GET /v1/uploads/:uploadId`                       | `UploadResponse`      |
| `head.byId(params)`     | `HEAD /v1/uploads/:uploadId`                      | `Response`            |
| `patch(params)`         | `PATCH /v1/uploads/:uploadId`                     | `UploadChunkResponse` |
| `put.part(params)`      | `PUT /v1/uploads/:uploadId/parts/:partIdentifier` | `UploadChunkResponse` |
| `get.byId.part(params)` | `GET /v1/uploads/:uploadId/parts/:partIdentifier` | `Response`            |
| `post.complete(params)` | `POST /v1/uploads/:uploadId/complete`             | `FileResponse`        |
| `delete(params)`        | `DELETE /v1/uploads/:uploadId`                    | `void`                |

### Create, upload, and complete a session

Creation requires `workspaceId`, `name`, `namespace`, `mimeType`, and `totalSizeBytes` in the body.
`totalSizeBytes` accepts a number or a decimal string; use a string for exact large values.
Optional JSON `metadata` defaults to an empty object. The optional `query.autoConfigName` flag
defaults to `false` and enables a four-digit suffix for conflicting names.

This example uploads a file that fits in one part:

```ts
const uploadBytes = new TextEncoder().encode('Example upload');

const session = await client.v1.uploads.post({
    body: {
        workspaceId: 'YOUR_WORKSPACE_UUID',
        name: 'example-upload',
        namespace: 'documents',
        mimeType: 'text/plain',
        totalSizeBytes: String(uploadBytes.byteLength),
        metadata: { source: 'readme-example' },
    },
});

const uploadedPart = await client.v1.uploads.patch({
    path: { uploadId: session.id },
    headers: { 'upload-offset': '0' },
    body: uploadBytes,
});

const publishedFile = await client.v1.uploads.post.complete({
    path: { uploadId: session.id },
});
```

For a file with multiple parts, upload every required part before calling `post.complete`. Each
part's body must match its complete byte range and be at most 5 MiB. Callers split the file, select
the parts, and schedule their requests. Completion returns the resulting file's metadata.

### Address parts by offset or identifier

`uploads.patch` requires the `upload-offset` header containing the exact initial byte of the part
as a nonnegative decimal string. Zero selects the first part. Its body contains raw bytes, using
the same Blob/File and buffer inputs as binary file upload.

`uploads.put.part` selects the part through `path.partIdentifier`, which accepts its UUID or positive
integer part sign as a string or number:

```ts
const partResult = await client.v1.uploads.put.part({
    path: { uploadId: 'YOUR_UPLOAD_UUID', partIdentifier: 1 },
    body: new TextEncoder().encode('Example upload'),
    query: { retryFailureAttempt: true },
});
```

Both upload methods accept optional `query.retryFailureAttempt`, defaulting to `false`. When `true`,
the API permits retrying a failed part and replacing conflicting staging for incomplete parts.
Completed parts accept identical bytes only. This flag controls the server's handling of the request;
the client sends one request per method call.

Part responses contain `id`, `partSign`, `initialByte`, `lastByte`, `status`, `totalCommittedOffset`,
`createdAt`, and nullable `completedAt`. Byte positions and the committed offset remain decimal
strings.

### List sessions and inspect progress

`uploads.get` accepts the [listing query fields](#list-and-filter-metadata) described above.

```ts
import { FSMOAD_UPLOAD_STATUSES } from 'fsmoad-client-interceptor';

const sessions = await client.v1.uploads.get({
    query: { page: 1, limit: 25, status: FSMOAD_UPLOAD_STATUSES.UPLOADING },
});

const sessionDetails = await client.v1.uploads.get.byId({
    path: { uploadId: 'YOUR_UPLOAD_UUID' },
});

const progress = await client.v1.uploads.head.byId({
    path: { uploadId: 'YOUR_UPLOAD_UUID' },
});
console.log(progress.headers.get('Upload-Offset'));
console.log(progress.headers.get('Upload-Length'));
```

The HEAD endpoint exposes the committed byte count as `Upload-Offset`, the total size as
`Upload-Length`, and `Cache-Control: no-store`. Native `headers.get` returns a string or `null`.

### Retrieve part bytes or cancel an upload

The part download endpoint reads the bytes of a completed part from the final file and returns an
unread `Response` with download headers:

```ts
const partContent = await client.v1.uploads.get.byId.part({
    path: { uploadId: 'YOUR_UPLOAD_UUID', partIdentifier: 1 },
});
const partBytes = new Uint8Array(await partContent.arrayBuffer());
```

To cancel a session and remove its staging parts:

```ts
await client.v1.uploads.delete({ path: { uploadId: 'YOUR_UPLOAD_UUID' } });
```

Successful cancellation returns no body.

## Application storage

Storage methods use the authenticated application's key. Their public method group is named
`applications`, while the HTTP routes are under `/v1/storage`.

| Method on `client.v1.applications` | HTTP endpoint              | Resolved value               |
| ---------------------------------- | -------------------------- | ---------------------------- |
| `get.storage()`                    | `GET /v1/storage`          | `ApplicationStorageResponse` |
| `get.storage.used()`               | `GET /v1/storage/used`     | `{ usedBytes: string }`      |
| `get.storage.reserved()`           | `GET /v1/storage/reserved` | `{ reservedBytes: string }`  |
| `get.storage.quota()`              | `GET /v1/storage/quota`    | `{ quotaBytes: string }`     |

```ts
const storage = await client.v1.applications.get.storage();
const usedStorage = await client.v1.applications.get.storage.used();
const reservedStorage = await client.v1.applications.get.storage.reserved();
const storageQuota = await client.v1.applications.get.storage.quota();
```

The combined response contains `totalQuotaBytes`, `usedBytes`, `reservedBytes`, and `sumedUsedBytes`
(spelled as returned by the API). All storage counters are decimal strings. The used counter excludes
reserved bytes; the reserved counter excludes used bytes.

## Health checks

| Method                      | HTTP endpoint       | Resolved value   |
| --------------------------- | ------------------- | ---------------- |
| `client.health.get.live()`  | `GET /health/live`  | `HealthResponse` |
| `client.health.get.ready()` | `GET /health/ready` | `HealthResponse` |

```ts
const liveness = await client.health.get.live();
const readiness = await client.health.get.ready();
console.log(readiness.status, readiness.components);
```

Health responses contain `status`, `timestamp`, and components for `api`, `storage.objects`,
`storage.staging`, and `database`. Component and overall statuses are `healthy`, `degraded`, or
`unhealthy`.

Liveness checks the API's dependencies. Readiness also reflects whether the process is accepting
work. The client parses and returns health payloads for both HTTP `200` and `503`; inspect the
returned status to decide how to handle an unhealthy or degraded service.

## Types, constants, and response models

The package exports `FsmoadApiClient` directly and also exposes it as `Fsmoad.ApiClient`. Public
request and response types are available through both prefixed direct exports and the `Fsmoad`
namespace:

```ts
import {
    Fsmoad,
    type FsmoadFileResponse,
    type FsmoadGetFilesRequest,
} from 'fsmoad-client-interceptor';

const filesRequest: FsmoadGetFilesRequest = { query: { page: 1, limit: 25 } };
const fileList = await client.v1.files.get(filesRequest);
const fileRecords: FsmoadFileResponse[] = fileList.data;

const namespacedRequest: Fsmoad.GetFilesRequest = filesRequest;
const resourceRequest: Fsmoad.models.files.requests.GetFiles = namespacedRequest;
```

Resource namespaces under `Fsmoad.models` include `applications`, `health`, `workspaces`, `files`,
and `uploads`, with request and/or response barrels. For example,
`Fsmoad.models.uploads.requests.CompleteUploadSession` aliases `Fsmoad.CompleteUploadSessionRequest`.
Error classes and constants are also available under `Fsmoad.errors.exceptions` and
`Fsmoad.errors.constants`.

### Status and disposition constants

| Direct constant export             | Type                           | Values                                                                            |
| ---------------------------------- | ------------------------------ | --------------------------------------------------------------------------------- |
| `FSMOAD_FILE_STATUSES`             | `FsmoadFileStatus`             | `pending`, `processing`, `READY`, `failed`, `deleted`                             |
| `FSMOAD_UPLOAD_STATUSES`           | `FsmoadUploadStatus`           | `created`, `uploading`, `committing`, `completed`, `aborted`, `expired`, `failed` |
| `FSMOAD_UPLOAD_CHUNK_STATUSES`     | `FsmoadUploadChunkStatus`      | `created`, `uploading`, `completed`, `aborted`, `failed`                          |
| `FSMOAD_FILE_CONTENT_DISPOSITIONS` | `FsmoadFileContentDisposition` | `attachment`, `inline`                                                            |

These are constant objects with uppercase keys and derived TypeScript value-union types. The
`Fsmoad` namespace exposes the objects without the `FSMOAD_` prefix, for example
`Fsmoad.FILE_STATUSES.READY`. The `READY` file status is uppercase in the API.

### Response model details

| Model                        | Contents                                                                                                                                                                               | Declaration                                                           |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `WorkspaceResponse`          | Workspace identity, title, description, name, slug, and timestamps.                                                                                                                    | [Workspaces](./src/models/workspaces/responses/workspaces.model.ts)   |
| `FileResponse`               | Identity, name, namespace, MIME type, extension, JSON metadata, byte size, status, row version, lifecycle timestamps, nullable workspace, and versioned content paths.                 | [Files](./src/models/files/responses/files.model.ts)                  |
| `UploadResponse`             | Session identity, file details, total byte size, metadata, status, creation/progress/completion/expiry timestamps, nullable workspace, nullable last uploaded chunk, and `fileChunks`. | [Upload sessions](./src/models/uploads/responses/uploads.model.ts)    |
| `UploadChunkResponse`        | Part identity and sign, byte range, status, committed offset, and creation/completion timestamps.                                                                                      | [Upload chunks](./src/models/uploads/responses/upload-chunk.model.ts) |
| `PaginationMetadata`         | Page, limit, page/record totals, and next/previous-page flags.                                                                                                                         | [Pagination](./src/models/pagination-metadata.model.ts)               |
| `HealthResponse`             | Overall and component statuses plus timestamp.                                                                                                                                         | [Health](./src/models/health/responses/health.model.ts)               |
| `ApplicationStorageResponse` | Combined application quota, usage, reservations, and combined usage.                                                                                                                   | [Storage](./src/models/applications/responses/storage.model.ts)       |

File `sizeBytes` and `rowVersion`, upload `totalSizeBytes`, and chunk byte positions and committed
offsets are strings, preserving large integer values. Timestamps remain strings. File lifecycle
timestamps such as `deletedAt`, `retentionUntil`, and `purgedAt` can be `null`.

`FileResponse.contentPaths.v1` contains `full` and `workspace`, each a string or `null`. File and
upload responses can have a `null` workspace. Upload `lastChunkUploadedAt`, `completedAt`, and
`lastChunkUploaded` can be `null`; chunk `completedAt` can also be `null`.

JSON metadata uses `Record<string, JsonValue>`, where `JsonValue` includes strings, numbers, booleans,
`null`, arrays, and nested objects. See the [public entry point](./src/index.ts) for the complete
list of exported request, response, and supporting types.

## Error handling

For an API error response with a JSON body, the client throws `FsmoadApiResponseError`. It preserves
the API's `statusCode`, `error`, `message`, and `requestId`.

```ts
import { FsmoadApiResponseError } from 'fsmoad-client-interceptor';

try {
    const requestedFile = await client.v1.files.get.byId({
        path: { fileId: 'YOUR_FILE_UUID' },
    });
    console.log(requestedFile);
} catch (error) {
    if (error instanceof FsmoadApiResponseError) {
        console.error(error.statusCode, error.error, error.message, error.requestId);
    } else {
        throw error;
    }
}
```

HEAD failures use the HTTP status, status text, and `x-request-id` header to construct the same error
class, because HEAD responses have no JSON body. If that header is absent, `requestId` is an empty
string. Network failures, timeouts, and response-decoding failures propagate as their original errors.

| Exported error class                | Trigger                                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------- |
| `FsmoadMissingApiClientConfigError` | Missing or empty `apiKey` or `baseUrl`.                                                |
| `FsmoadAdminRestrictedApiKeyError`  | An administrator API key is supplied.                                                  |
| `FsmoadBrowserEnvironmentError`     | `useInBrowser` does not match the presence of `window`.                                |
| `FsmoadNotHttpsError`               | HTTPS is required but the supplied base URL uses another protocol.                     |
| `FsmoadMissingPathParameterError`   | A route parameter is absent, `undefined`, or `null`.                                   |
| `FsmoadApiResponseError`            | An endpoint reports an API error, subject to the documented health and `304` handling. |
| `FsmoadInvalidRequestUrlError`      | The internal transport receives a request URL without a method or path.                |
| `FsmoadUnsupportedHttpMethodError`  | The internal transport receives an unsupported HTTP method.                            |

The package also exports corresponding `FSMOAD_*_ERROR_NAME` constants.

## Development and packaging

Use Node.js 24 for development, as specified in `.nvmrc`.

```sh
nvm use
npm ci
npm run check
npm run build
```

| Command              | Purpose                                                  |
| -------------------- | -------------------------------------------------------- |
| `npm run tsc`        | Check TypeScript without emitting files.                 |
| `npm run lint`       | Run ESLint with zero warnings allowed.                   |
| `npm run lint:fix`   | Apply automatic lint fixes.                              |
| `npm run format`     | Check formatting.                                        |
| `npm run format:fix` | Format project files.                                    |
| `npm run check`      | Run TypeScript, lint, and formatting checks.             |
| `npm run build`      | Clean and compile the library into `dist/`.              |
| `npm run dev`        | Compile and rebuild when source files change.            |
| `npm run clean`      | Remove generated build output.                           |
| `npm pack --dry-run` | Run packaging checks/build and inspect package contents. |

There is currently no configured test runner or test script. CI and the pre-push hook run formatting,
TypeScript, and lint checks.

```text
src/
  api/
    client.service.ts               Client construction and API groups
    request-interceptor.service.ts  Shared fetch transport
    requests/                       Endpoint services and base service
  models/                           Request and response declarations
  types/                            Supporting types and constant objects
  errors/                           Error classes and name constants
  ports/                            Service contracts
  constants/                        Shared constants
  index.ts                          Direct package exports
  fsmoad.ts                         Fsmoad namespace exports
```

The build produces ESM JavaScript, `.d.ts` declarations, declaration maps, and source maps in `dist/`.
Relative `.ts` import extensions are rewritten for emitted JavaScript. The package entry points
resolve to `dist/index.js` and `dist/index.d.ts`; the published package includes `dist/`, TypeScript
sources, the README, and the license. Its `prepack` script runs `npm run check` and `npm run build`.

## License

MIT. See [LICENSE](./LICENSE).
