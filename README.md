# fsmoad-client-interceptor

TypeScript library for typed API calls and request interception for the FSMOAD
files-api service.

This repository currently provides the library scaffold. API endpoint wrappers,
request interceptors, and request/response declarations can be added through the
public entry point at `src/index.ts`.

## Development

Use Node.js 24 for development, as specified in `.nvmrc`. The package targets
Node.js 18 and later and uses ECMAScript modules (ESM).

```sh
nvm use
npm ci
npm run check
npm run build
```

| Command              | Purpose                                            |
| -------------------- | -------------------------------------------------- |
| `npm run build`      | Clean and compile the library into `dist/`.        |
| `npm run dev`        | Compile and rebuild when source files change.      |
| `npm run clean`      | Remove generated build output.                     |
| `npm run typecheck`  | Check TypeScript without emitting files.           |
| `npm run lint`       | Check the source and ESLint configuration.         |
| `npm run lint:fix`   | Apply automatic lint fixes.                        |
| `npm run format`     | Check formatting.                                  |
| `npm run format:fix` | Format project files.                              |
| `npm run check`      | Run type checking, linting, and formatting checks. |
| `npm pack --dry-run` | Build and inspect the npm package contents.        |

No test suite, test runner, or test scripts are configured.

## Source and build output

```text
src/
  index.ts              Public exports for the library
tsconfig.json           Shared TypeScript and type-checking options
tsconfig.build.json     JavaScript and declaration emission
eslint.config.js        ESLint configuration for JavaScript and TypeScript
dist/                   Generated ESM, declarations, and source maps
```

Add implementation modules under `src/` and re-export the public API from
`src/index.ts`. The build emits JavaScript and `.d.ts` declarations with source
maps. Relative TypeScript import extensions are rewritten for the compiled ESM.

## Packaging

The package entry points resolve to `dist/index.js` and `dist/index.d.ts`.
The npm package includes `dist/`, TypeScript sources for declaration maps,
the README, and the license. Build tooling and local configuration stay out of
the published package.

`npm pack` and `npm publish` run the build automatically through `prepack`.

## License

MIT. See [LICENSE](./LICENSE).
