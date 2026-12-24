# Development and deployment

This document covers maintaining, building, and preparing the `fsmoad-client-interceptor` npm
package. For installation, configuration, and library usage, see the [README](./README.md).

## Development setup

Use Node.js 24 for development, as specified in `.nvmrc`.

```sh
nvm use
npm ci
npm run check
npm run build
```

## Commands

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

## Verification

There is currently no configured test runner or test script. CI and the pre-push hook run formatting,
TypeScript, and lint checks.

## Source layout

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

## Build output and packaging

The build produces ESM JavaScript, `.d.ts` declarations, declaration maps, and source maps in `dist/`.
Relative `.ts` import extensions are rewritten for emitted JavaScript. The package entry points
resolve to `dist/index.js` and `dist/index.d.ts`; the published package includes `dist/`, TypeScript
sources, the README, and the license. Its `prepack` script runs `npm run check` and `npm run build`.
