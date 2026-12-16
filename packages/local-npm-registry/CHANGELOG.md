# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## 🔖 [1.0.5] (2026-12-12)

### 🏗️ Changed

- Upgraded `@aneuhold/eslint-config` to `^3.1.0` and updated `@aneuhold/core-ts-lib` to `^2.4.12`.

## 🔖 [1.0.4] (2026-11-11)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-lib` dependency to 2.4.11.

## 🔖 [1.0.3] (2026-09-18)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-lib` to `^2.4.10`.

### 🩹 Fixed

- Installs into pnpm 12 projects no longer fail with `unexpected argument '--@<scope>:registry'`. The scoped registry and auth token are passed to pnpm as `--config.` flags, which pnpm 10 through 12 accept.

## 🔖 [1.0.1] (2026-08-14)

### 🏗️ Changed

- Updated `commander` to `^15.0.0`, `execa` to `^10.0.1`, `js-yaml` to `^5.2.3`, `fs-extra` to `^11.4.0`, and `verdaccio` to `^6.9.2`.
- Updated `@aneuhold/core-ts-lib` to `^2.4.8`.

## 🔖 [1.0.0] (2026-08-13)

### ✅ Added

- Added `local-npm prune`, which drops packages whose publishing directory no longer exists, removes their versions from the registry, and resets their subscribers.
- Added `--path` to `local-npm subscribe` and `local-npm unpublish`, and `--all-paths` to `local-npm unpublish`, for choosing which publishing directory to act on when a package is published from several.
- Publishing a package now also republishes every locally published package that depends on it, in dependency order, so a project subscribed only to the far end of a chain still receives the edit. Packages nothing subscribes to are skipped.
- Each publish pins the locally published packages it depends on into its tarball, so a subscriber installs the exact builds that publish produced rather than whatever the range resolves to.
- A subscribing project installs once per publish no matter how many of the published packages it subscribes to.

### 🏗️ Changed

- _Breaking Change:_ The local package store is keyed by publishing directory as well as package name, so one package can be published from several checkouts at once, each with its own versions and subscribers. Any existing store is renamed to a `.deprecated-<timestamp>` file next to it and replaced with an empty one, so every project has to subscribe again after upgrading.
- Published versions take the form `<yourVersion>-<pathSlug>.<timestamp>` (for example `1.2.3-pa1b2c3d4.20250528123456789`) rather than `<yourVersion>-<timestamp>`. The slug identifies the publishing directory, which is what keeps two checkouts of one package off the same version.
- Commands no longer write and restore `.npmrc` or `.yarnrc.yml` files in your projects. The local registry is passed to the package manager on each invocation instead.
- Commands hold a single system-wide lock for their whole run and wait for whichever command holds it, reporting how long they have waited, rather than giving up after ten seconds.
- Removing versions from the registry is scoped to one publishing directory. `local-npm unpublish` and the sweep that follows each publish both leave other directories' versions in place.
- `local-npm list` prints each publishing directory under its package name and marks the current directory.
- `local-npm clear-store` also empties the Verdaccio storage.

### 🩹 Fixed

- A publish killed before it recorded anything no longer compounds suffixes onto the version on the next run.
- Subscribing to a package from a different publishing directory than the one a project is already subscribed to moves the subscription and keeps the original specifier, rather than leaving the project bound to both.
- Subscribing while a project is left holding a local version no longer records that local version as the specifier to restore on unsubscribe, which left the project unresolvable.
- A publish that fails partway restores every `package.json` it wrote, so no pinned specifier is left behind.

## 🔖 [0.2.34] (2026-06-19)

### 🏗️ Changed

- Moved the Vitest config to a shared base (`vitest.shared.ts`) merged in with `mergeConfig`, raising the per-test timeout to 20s.

## 🔖 [0.2.33] (2026-06-12)

### 🏗️ Changed

- Renamed service files to use the `.service.ts` naming convention (e.g. `LocalPackageStoreService.ts` → `LocalPackageStore.service.ts`, `VerdaccioService.ts` → `Verdaccio.service.ts`, `PackageManagerService.ts` → `PackageManager.service.ts`, etc.).
- Converted `private static` methods to native `#` private class fields in `UnsubscribeCommand`.

## 🔖 [0.2.32] (2026-04-21)

### 🩹 Fixed

- `VerdaccioService` no longer uses `declare module 'verdaccio'` to augment the `runServer` type, which was incompatible with JSR publishing restrictions. It now casts `runServer` through a local `verdaccioRunServer` typed alias at the single call site.

## 🔖 [0.2.30] (2026-03-15)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-lib` dependency to `^2.4.3`.

## 🔖 [0.2.29] (2026-03-13)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.4.2`.

## 🔖 [0.2.28] (2026-02-28)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.4.1`.

## 🔖 [0.2.27] (2026-02-22)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.4.0`.

## 🔖 [0.2.26] (2026-02-21)

### 🏗️ Changed

- Updated dev dependency: now requires `@aneuhold/main-scripts@^2.8.3`.
- Added `{ cause: error }` to `Error` constructors in `MutexService` for improved error chaining.

## 🔖 [0.2.25] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.3.18`.

## 🔖 [0.2.24] (2026-02-06)

### ✅ Added

- Added `check` script (`tsc --noEmit`) to enable TypeScript checks locally and in CI.

### 🏗️ Changed

- Bumped package version to `0.2.24` and updated dev scripts for type checking.

## 🔖 [0.2.23] (2025-12-14)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-lib@^2.3.16`.

## 🔖 [0.2.22] (2025-12-14)

### 🏗️ Changed

- Updated dependencies for compatibility

## 🔖 [0.2.21] (2025-12-07)

### 🏗️ Changed

- Updated all type imports to use `import type` for improved clarity and build performance.
- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.3.14`, `execa@^9.6.1`, and `verdaccio@^6.2.4`.
- Updated dev dependencies for compatibility: `prettier`, `tsx`, and `vitest`.

## 🔖 [0.2.20] (2025-12-07)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.3.13`.

## 🔖 [0.2.19] (2025-12-03)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-lib@^2.3.12`, `js-yaml@^4.1.1`, and `verdaccio@^6.2.3`.
- Development dependencies updated for compatibility: `@types/node`, `prettier`, `rimraf`, and `vitest`.

## 🔖 [0.2.18] (2025-11-26)

### 🏗️ Changed

- Updated type-only import for `PackageJson` in test files for improved clarity and build performance.
- Updated dependency: now requires `@aneuhold/core-ts-lib@^2.3.11`.

## 🔖 [0.2.17] (2025-11-23)

### 🏗️ Changed

Updated dependency: now requires `@aneuhold/core-ts-lib@^2.3.11`.
Updated build scripts to use new version propagation and build flow.
No direct code changes; version bump for compatibility.

## 🔖 [0.2.16] (2025-11-09)

### 🏗️ Changed

- Refactored all service and utility files to use `import type` for type-only imports, improving build performance and clarity.
- Updated internal imports to separate type and value imports from dependencies and internal modules.
- No breaking changes; all updates are internal refactors for TypeScript best practices.

## 🔖 [0.2.15] (2025-11-08)

### 🏗️ Changed

- Updated dependencies for compatibility and security improvements

## 🔖 [0.2.14] (2025-10-25)

### 🏗️ Changed

- Updated dependencies in package.json for compatibility and security improvements
- Updated test configuration: switched to serial test execution and improved Verdaccio logging config

## 🔖 [0.2.13] (2025-10-17)

### 🏗️ Changed

- Improved and expanded JSDoc comments and documentation for public types and methods throughout the package

## 🔖 [0.2.12] (2025-09-01)

### ✅ Added

- Added a project image to the README for improved documentation and visual identity.

## 🔖 [0.2.11] (2025-07-12)

### ✅ Added

- Added comment header "# Created by local-npm-registry" to generated configuration files
- Added `isConfigGenerated()` method to detect files created by local-npm-registry

### 🏗️ Changed

- Enhanced registry configuration restoration to properly handle generated files
- Improved test coverage for generated configuration file handling

### 🩹 Fixed

- Fixed bug where generated configuration files were not properly identified during restoration
- Fixed restoration process to correctly remove generated files when original didn't exist

## 🔖 [0.2.10] (2025-07-04)

### 🩹 Fixed

- Fixed missing option for execa to address the original `PackageManagerService.install()` problem in version 0.2.9.

## 🔖 [0.2.9] (2025-07-04)

### 🩹 Fixed

- Fixed environment variable interference in `PackageManagerService.install()` by cleaning npm*config* variables

## 🔖 [0.2.8] (2025-06-26)

### 🏗️ Changed

- Added directory field to repository configuration in package.json

## 🔖 [0.2.7] (2025-06-25)

### ✅ Added

- CHANGELOG.md file now included in published package

## 🔖 [0.2.6] (2025-06-19)

### 🏗️ Changed

- Updated dependencies: `@types/node` to ^22.15.32, `eslint` to ^9.29.0, `tsx` to ^4.20.3, `vitest` to ^3.2.4
- Updated package.json scripts and configurations

### 🩹 Fixed

- Fixed GitHub Actions deployment workflow authentication issues
- Added proper GitHub token configuration for git tag creation
- Updated workflow permissions to allow repository write access

<!-- Link References -->
[1.0.5]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v1.0.4...local-npm-registry-v1.0.5
[1.0.4]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v1.0.3...local-npm-registry-v1.0.4
[1.0.3]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v1.0.1...local-npm-registry-v1.0.3
[1.0.1]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v1.0.0...local-npm-registry-v1.0.1
[1.0.0]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.34...local-npm-registry-v1.0.0
[0.2.34]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.33...local-npm-registry-v0.2.34
[0.2.33]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.32...local-npm-registry-v0.2.33
[0.2.32]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.30...local-npm-registry-v0.2.32
[0.2.30]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.29...local-npm-registry-v0.2.30
[0.2.29]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.28...local-npm-registry-v0.2.29
[0.2.28]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.27...local-npm-registry-v0.2.28
[0.2.27]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.26...local-npm-registry-v0.2.27
[0.2.26]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.25...local-npm-registry-v0.2.26
[0.2.25]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.24...local-npm-registry-v0.2.25
[0.2.24]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.23...local-npm-registry-v0.2.24
[0.2.23]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.22...local-npm-registry-v0.2.23
[0.2.22]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.21...local-npm-registry-v0.2.22
[0.2.21]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.20...local-npm-registry-v0.2.21
[0.2.20]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.19...local-npm-registry-v0.2.20
[0.2.19]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.18...local-npm-registry-v0.2.19
[0.2.18]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.17...local-npm-registry-v0.2.18
[0.2.17]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.16...local-npm-registry-v0.2.17
[0.2.16]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.15...local-npm-registry-v0.2.16
[0.2.15]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.14...local-npm-registry-v0.2.15
[0.2.14]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.13...local-npm-registry-v0.2.14
[0.2.13]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.12...local-npm-registry-v0.2.13
[0.2.12]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.11...local-npm-registry-v0.2.12
[0.2.11]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.10...local-npm-registry-v0.2.11
[0.2.10]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.9...local-npm-registry-v0.2.10
[0.2.9]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.8...local-npm-registry-v0.2.9
[0.2.8]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.7...local-npm-registry-v0.2.8
[0.2.7]: https://github.com/aneuhold/ts-libs/compare/local-npm-registry-v0.2.6...local-npm-registry-v0.2.7
[0.2.6]: https://github.com/aneuhold/ts-libs/releases/tag/local-npm-registry-v0.2.6
