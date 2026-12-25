# Development and deployment

The public npm package is `@mother-ofall-demos/fsmoad-client-interceptor`. This repository follows
the same release flow as `custom-validators`: develop changes on `develop`, prepare a release
branch, merge it into `develop` and `master`, then push an unprefixed stable version tag.
The [release workflow](.github/workflows/release.yml) publishes the verified npm tarball and
creates a GitHub release with generated notes. See the [README](README.md) for library usage.

## Development setup

Use Node.js 24 for development, as specified in `.nvmrc`. Published code supports Node.js 18+
and browsers with the native web APIs described in the README. Development dependencies have
their own, newer Node.js requirements and are not installed by package consumers.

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

## Build output and verification

The build produces ESM JavaScript, `.d.ts` declarations, declaration maps, and source maps in
`dist/`. Relative `.ts` import extensions are rewritten for emitted JavaScript. The entry points
resolve to `dist/index.js` and `dist/index.d.ts`. The package includes `dist/`, TypeScript sources
for declaration-map navigation, the README, and the MIT license. Husky and Concurrently are
development dependencies; there are no runtime dependencies. The `prepack` script checks and
builds the library before local packing or publishing.

There is no configured unit test runner. The [reusable checks](.github/workflows/checks.yml)
run TypeScript, lint, formatting, and the build on Node.js 24, then install the packed tarball in a
clean consumer with lifecycle scripts disabled. They verify ESM exports and client construction on
Node.js 24 and 18.0.0, and type declarations with NodeNext and browser bundler resolution.
These are package smoke checks; they do not call a live API. The pre-push hook checks formatting,
TypeScript, and lint locally.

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

## One-time npm and GitHub setup

### 1. Prepare accounts and GitHub settings

1. Use an npm account with a verified email, two-factor authentication, and permission to publish
   public packages under the `@mother-ofall-demos` npm organization. The npm organization is
   separate from the GitHub organization; use the existing npm organization if `custom-validators`
   already belongs to it. Otherwise, create it on npm and grant the maintainer/team package access.
2. Push these changes through a pull request into `develop`, then merge them into `master` before
   publishing. Ensure GitHub Actions is enabled in this repository.
3. In **GitHub → Settings → Environments**, create an environment named exactly `npm`. If setting
   deployment restrictions, allow release **tags**, such as `*.*.*`; allowing only branches will
   block the tag-triggered publish job. Add required reviewers if desired.
4. Configure branch protection/rulesets for `develop` and `master` to require the CI check
   **Required checks**. Replace the former `FORMAT`, `TSC`, and `LINT` required checks if configured.
   Keep the existing contribution and review rules. Restrict release tag creation to maintainers
   if desired.

### 2. Create the npm package with its first publication

The first publication creates the npm package; there is no separate `npm init` or GitHub package
linking step. A package must exist before its trusted publisher can be configured, so bootstrap
`1.0.0` locally once. See [npm scoped public packages](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/)
and [npm trust prerequisites](https://docs.npmjs.com/cli/v11/commands/npm-trust/#prerequisites).

Start from the reviewed `master` commit with a clean working tree:

```sh
git switch master
git pull --ff-only origin master
git status --short
nvm use
npm ci
npm login --registry=https://registry.npmjs.org
npm whoami --registry=https://registry.npmjs.org
npm view @mother-ofall-demos/fsmoad-client-interceptor versions --json --registry=https://registry.npmjs.org
```

For a new package, the last command should return `E404`. If it exists, confirm ownership and use
an unused version instead; skip bootstrapping if it is already your published package. Other
errors, such as network or authentication failures, do not establish availability.

Confirm `package.json` and `package-lock.json` both contain the intended initial version (`1.0.0`
in this checkout). Inspect the package, then publish it with your account's interactive 2FA:

```sh
npm pack --dry-run
npm publish --access public --registry=https://registry.npmjs.org
npm view @mother-ofall-demos/fsmoad-client-interceptor@1.0.0 version --registry=https://registry.npmjs.org
```

Do not push a `1.0.0` tag to run this version through CI publishing again: npm versions cannot be
republished. The next automated release can use `1.0.1`. This local bootstrap does not create
a GitHub release or GitHub Actions provenance.

### 3. Connect npm trusted publishing

Open the [npm package page](https://www.npmjs.com/package/@mother-ofall-demos/fsmoad-client-interceptor),
then **Settings → Trusted publishing → GitHub Actions**, and configure:

| Field                | Value                                |
| -------------------- | ------------------------------------ |
| Organization or user | `Mother-ofall-Demos`                 |
| Repository           | `fsmoad-client-interceptor`          |
| Workflow filename    | `release.yml`                        |
| Environment          | `npm`                                |
| Allowed action       | Direct publishing with `npm publish` |

Enter only `release.yml`, without `.github/workflows/`. Values must match exactly. This is the
connection between npm and this codebase; `repository.url` already identifies the GitHub repository.
No `NPM_TOKEN` secret is needed. The workflow uses GitHub-hosted runners, Node.js 24, npm 11, and
`id-token: write`. Release jobs disable npm caching and publish the checked tarball without
executing package scripts or installing project dependencies in the publish job.

Complete the first automated publication within two days of adding the publisher. If it expires,
delete and recreate it before releasing. Once verified, npm's **Publishing access → Require
two-factor authentication and disallow tokens** setting can be enabled; OIDC remains available.
Public packages published from a public repository through OIDC receive provenance automatically.
See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

## Publish subsequent versions

### 1. Prepare the release branch

Merge the feature/fix pull requests into `develop`. From a clean working tree, prepare an unused
stable version. The commands below use `1.0.1` as an example; replace it consistently for later
releases.

```sh
git switch develop
git pull --ff-only origin develop
git switch -c release/1.0.1
nvm use
npm ci
npm view @mother-ofall-demos/fsmoad-client-interceptor versions --json --registry=https://registry.npmjs.org
```

Proceed only if the registry query succeeds and the intended version is absent. Prepare the version:

```sh
npm version 1.0.1 --no-git-tag-version
npm run check
npm run build
npm pack --dry-run
git diff --check
```

Review the version changes and package contents, then commit and push:

```sh
git add package.json package-lock.json
git commit -m "Release 1.0.1"
git push -u origin release/1.0.1
```

### 2. Merge the release into develop and master

Open two pull requests from the same release branch:

| Head branch     | Base branch | Pull request title         |
| --------------- | ----------- | -------------------------- |
| `release/1.0.1` | `develop`   | `Release/1.0.1 to develop` |
| `release/1.0.1` | `master`    | `Release/1.0.1 to master`  |

Wait for CI and required reviews, then merge both pull requests. Keep the release branch until
both are merged. Do not publish this version locally.

### 3. Tag the merged release on master

```sh
git switch master
git pull --ff-only origin master
git status --short
node --input-type=module -e "import fs from 'node:fs'; console.log(JSON.parse(fs.readFileSync('package.json', 'utf8')).version);"
npm view @mother-ofall-demos/fsmoad-client-interceptor versions --json --registry=https://registry.npmjs.org
```

Confirm the working tree is clean, the checked-out release commit contains the intended changes,
the printed version is `1.0.1`, and that version is still absent from the registry. Then:

```sh
git tag 1.0.1
git push origin 1.0.1
```

Tags use `MAJOR.MINOR.PATCH`, without `v` or prerelease suffixes. The tag must match the package
version and both lockfile versions. Its commit must be in `origin/master` history. If `master`
has advanced, select the intended merged release commit before tagging.

### 4. Monitor and verify

Open [GitHub Actions → Release](https://github.com/Mother-ofall-Demos/fsmoad-client-interceptor/actions/workflows/release.yml).
The workflow validates the tag, runs the reusable checks without npm caching, publishes the
verified `npm-package` artifact through the `npm` environment, and creates a GitHub release.
Approve the environment deployment if reviewers are configured.

```sh
npm view @mother-ofall-demos/fsmoad-client-interceptor@1.0.1 version dist.integrity --registry=https://registry.npmjs.org
npm install @mother-ofall-demos/fsmoad-client-interceptor@1.0.1
```

Run the install in a consuming project. Imports use the scoped package name:

```ts
import { FsmoadApiClient } from '@mother-ofall-demos/fsmoad-client-interceptor';
```

If checks fail before publishing, fix the failure and release from the corrected commit. Never move
or reuse a tag for a published version. If npm publishing succeeded but the GitHub release failed,
rerun only the failed GitHub release job or create the release for the existing tag; do not
republish the npm version. npm authentication failures usually require checking the exact trusted
publisher fields, publisher expiry, environment, and permission to publish under the npm scope.
