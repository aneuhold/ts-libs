# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## 🔖 [2.4.12] (2026-12-12)

### 🏗️ Changed

- Upgraded `@aneuhold/eslint-config` to `^3.1.0`.
- `NoopLogger` and `NoopTracer` are now defined in `utils` instead of the `ILogger` and `ITracer` interface files. They are still exported from the package.
- `ReplaceInFilesOptions` is now defined in its own types file instead of `FileSystem.service.ts`. It is still exported from the package.
- Updated the README example to use `DR`.

### 🔥 Removed

- *Breaking Change:* Removed the `DependencyRegistry` export. Use `DR` instead.

## 🔖 [2.4.11] (2026-11-11)

### 🩹 Fixed

- `FileSystemService` changed-file detection now includes untracked files that are not git-ignored, in addition to files changed compared to `origin/main`.

## 🔖 [2.4.10] (2026-09-18)

### 🏗️ Changed

- No direct code changes; version bump for compatibility.

## 🔖 [2.4.8] (2026-08-14)

### 🏗️ Changed

- No direct code changes; version bump for compatibility.

## 🔖 [2.4.7] (2026-08-13)

### 🏗️ Changed

- No direct code changes; version bump for compatibility.

## 🔖 [2.4.6] (2026-06-19)

### 🏗️ Changed

- Moved the Vitest config to a shared base (`vitest.shared.ts`) merged in with `mergeConfig`, raising the per-test timeout to 20s.

## 🔖 [2.4.5] (2026-06-12)

### 🏗️ Changed

- Renamed all service files to use the `.service.ts` naming convention (e.g. `ArrayService.ts` → `Array.service.ts`, `DateService.ts` → `Date.service.ts`, `FileSystemService.ts` → `FileSystem.service.ts`, etc.).
- Converted `private static` methods and properties to native `#` private class fields in `ChangelogService`, `ChangelogParser`, and `GitTagService`.
- Migrated root eslint config from `eslint.config.js` to `eslint.config.ts`.

## 🔖 [2.4.4] (2026-04-21)

### ✅ Added

- Added `JsonUtils` class with a `parseWithGuard` static method for type-safe JSON parsing validated by a type guard.
- Added `isJsonWithVersionProperty`, `isPackageJson`, and `isPackageJsonWithoutVersion` type guard functions.
- Added `PackageJsonWithoutVersion` type — a `PackageJson` variant where `version` is optional.
- Added `isRequiredSectionType` type guard in `ChangelogService/types`.
- Exported `JsonUtils`, the new type guards, and `PackageJsonWithoutVersion` from the browser entry point.

### 🏗️ Changed

- `DeepPartial<T>` now uses `Record<PropertyKey, unknown>` instead of `object` for the recursive constraint, making narrowing more precise.
- `ErrorUtils.throwErrorList` and `throwError` now accept `unknown` instead of `object` for the erroneous-object parameter.
- `DependencyService` and `PackageService` internals now use `JsonUtils.parseWithGuard` instead of unsafe casts when reading JSON files.
- `DateService.reviveDatesRecursive` refactored to use a private `isPlainRecord` helper instead of an inline cast.

## 🔖 [2.4.3] (2026-03-15)

### ✅ Added

- Added `DeepPartial<T>` utility type that recursively makes all properties of a type optional, exported from both the main and browser entry points.

## 🔖 [2.4.2] (2026-03-13)

### 🩹 Fixed

- Replaced deprecated `rmdir` with `rm` in `ChangelogService` test cleanup.

## 🔖 [2.4.1] (2026-02-28)

### 🏗️ Changed

- Updated `tsconfig.json` to exclude the `lib` directory from TypeScript compilation.

## 🔖 [2.4.0] (2026-02-22)

### ✅ Added

- Added `DateService.getDaySinceEpoch()` static method to get the calendar day number since the Unix epoch for a given date in local time.
- Added `DateService.getCalendarDaysBetween()` static method to get the number of calendar days between two dates, ignoring the time-of-day component.

## 🔖 [2.3.19] (2026-02-21)

### 🏗️ Changed

- Improved `@param` JSDoc documentation in `ArrayService`, `ITracer`, and `NoopTracer`.
- Added `{ cause: error }` to `Error` constructors in `DependencyService` and `FileSystemService` for better error chaining.
- Fixed `@throws {Error}` JSDoc format in `ChangelogFileService`, `ChangelogService`, `ChangelogValidator`, and `JsrPackageService`.

## 🔖 [2.3.18] (2026-02-21)

### 🩹 Fixed

- Fixed `FileSystemService` git diff command to include uncommitted changes by using `git merge-base origin/main HEAD` instead of `origin/main...HEAD`.
- Simplified the fallback diff command from `git diff HEAD~1 HEAD` to `git diff HEAD~1`.

## 🔖 [2.3.17] (2026-02-06)

### ✅ Added

- Added `check` script (`tsc --noEmit`) to validate TypeScript types locally and in CI.

### 🏗️ Changed

- Bumped package version to `2.3.17`.

## 🔖 [2.3.16] (2025-12-14)

### ✅ Added

- Added `DateService.reviveDatesRecursive()` to recursively revive dates in objects.

## 🔖 [2.3.15] (2025-12-14)

### 🏗️ Changed

- Updated dependencies for compatibility

## 🔖 [2.3.14] (2025-12-07)

### 🏗️ Changed

- Updated all type imports to use `import type` for improved clarity and build performance.
- Updated dependencies: now requires `prettier@^3.7.4`, `tsx@^4.21.0`, and `vitest@^4.0.15`.

## 🔖 [2.3.13] (2025-12-07)

### 🏗️ Changed

- Updated development dependencies: `@types/node`, `nodemon`, `prettier`, `rimraf`, and `vitest` for compatibility.
- Added support for `allowSlowTypes` in JSR publish validation and publishing methods.

## 🔖 [2.3.12] (2025-12-03)

### ✅ Added

- Added `DateService.dateReviver` for automatic ISO date string parsing in JSON responses.
- Added unit tests for `dateReviver` covering date parsing and edge cases.

### 🏗️ Changed

- Updated development dependencies: `@types/node`, `nodemon`, `prettier`, `rimraf`, and `vitest` for compatibility.

## 🔖 [2.3.11] (2025-11-23)

### ✅ Added

- Added `propagatePackageVersion` and `validatePackageDependents` utilities to `DependencyService` for automated version propagation and validation across workspace packages.
- Updated type definitions for `PackageJson` to include `scripts` property.

## 🔖 [2.3.10] (2025-11-09)

### 🏗️ Changed

- Refactored type-only imports in `src/browser.ts` to use proper `import type` and value imports, improving clarity and build performance.
- Updated exports in `src/browser.ts` to move `VersionType` from type to value export, ensuring correct usage in browser builds.

## 🔖 [2.3.9] (2025-11-09)

### 🏗️ Changed

- Refactored all service, type, and utility files to use `import type` for type-only imports, improving build performance and clarity.
- Updated internal imports to separate type and value imports from dependencies and internal modules.
- No breaking changes; all updates are internal refactors for TypeScript best practices.

## 🔖 [2.3.8] (2025-11-08)

### 🏗️ Changed

- Updated dependencies for compatibility and security improvements

## 🔖 [2.3.7] (2025-11-07)

### 🏗️ Changed

- Updated package.json: changed `main` and `types` fields to use browser entry points
- Removed unused `module` field from package.json

## 🔖 [2.3.6] (2025-11-06)

### ✅ Added

- New browser-safe bundle: added src/browser.ts and updated exports for browser/node compatibility.

### 🏗️ Changed

- Refactored exports in package.json for browser/node/default support.
- Marked package as side-effect free in package.json ("sideEffects": false).
- Refactored src/index.ts to re-export from browser.ts and separate Node-specific exports.

## 🔖 [2.3.5] (2025-11-02)

### ✅ Added

- New tests for `FileSystemService.getAllFilePaths` and `getAllFilePathsRelative` to verify handling of circular symlinks

### 🏗️ Changed

- Refactored `getAllFilePaths` to use `readdir` with `recursive` and `withFileTypes` for improved performance and reliability
- Updated logic to skip symlinks and prevent infinite loops when traversing directories

### 🩹 Fixed

- Fixed infinite loop issue when traversing directories with circular symlinks in `FileSystemService`

## 🔖 [2.3.4] (2025-10-25)

### 🏗️ Changed

- Updated dependencies in package.json for compatibility and security improvements

## 🔖 [2.3.3] (2025-10-16)

### 🏗️ Changed

- Added JSDoc comments to all public types in `src/types` for improved documentation and clarity
- Updated `JsonWithVersionProperty`, `PackageJson`, `PackageJsonInfo`, and `PackageJsonMap` interfaces with detailed descriptions

## 🔖 [2.3.2] (2025-07-04)

### ✅ Added

- New `hasChangesComparedToMain` method in `FileSystemService` to check if directory has changes compared to main branch
- New `getGitDiffCommand` private method in `FileSystemService` to determine appropriate git diff command

### 🏗️ Changed

- Updated `PackageServiceUtils.bumpVersionAndInitializeChangelog` to check for changes before version bumping
- Package version bump now skips if no changes are detected compared to main branch

## 🔖 [2.2.14] (2025-06-26)

### 🏗️ Changed

- Added directory field to repository configuration in package.json

## 🔖 [2.2.13] (2025-06-25)

### ✅ Added

- CHANGELOG.md file now included in published package
- New `getChangelogContentForVersion` method in ChangelogService for extracting changelog content for releases

## 🔖 [2.2.12] (2025-06-19)

### ✅ Added

- New `ChangelogService` with comprehensive changelog management functionality
- Added `ChangelogFileService` for file operations and validation
- Added `ChangelogGenerator` for generating changelog entries
- Added `ChangelogParser` for parsing existing changelogs
- Added `ChangelogValidator` for validating changelog structure
- Added `GitTagService` for Git tag operations
- Added `RepositoryInfoService` for repository information
- New `DependencyService` for dependency management operations
- New `StringService` with utility string functions
- New `VersionType` enum for semantic version types
- Added `bumpVersionAndInitializeChangelog.ts` script for automated version management

### 🏗️ Changed

- Refactored `PackageService` with improved utilities and structure
- Updated dependencies: `@types/node` to ^22.15.32, `eslint` to ^9.29.0, `tsx` to ^4.20.3, `vitest` to ^3.2.4

### 🩹 Fixed

- Fixed GitHub Actions deployment workflow authentication issues
- Added proper GitHub token configuration for git tag creation
- Updated workflow permissions to allow repository write access

<!-- Link References -->
[2.4.12]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.11...core-ts-lib-v2.4.12
[2.4.11]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.10...core-ts-lib-v2.4.11
[2.4.10]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.8...core-ts-lib-v2.4.10
[2.4.8]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.7...core-ts-lib-v2.4.8
[2.4.7]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.6...core-ts-lib-v2.4.7
[2.4.6]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.5...core-ts-lib-v2.4.6
[2.4.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.4...core-ts-lib-v2.4.5
[2.4.4]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.3...core-ts-lib-v2.4.4
[2.4.3]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.2...core-ts-lib-v2.4.3
[2.4.2]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.1...core-ts-lib-v2.4.2
[2.4.1]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.4.0...core-ts-lib-v2.4.1
[2.4.0]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.19...core-ts-lib-v2.4.0
[2.3.19]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.18...core-ts-lib-v2.3.19
[2.3.18]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.17...core-ts-lib-v2.3.18
[2.3.17]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.16...core-ts-lib-v2.3.17
[2.3.16]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.15...core-ts-lib-v2.3.16
[2.3.15]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.14...core-ts-lib-v2.3.15
[2.3.14]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.13...core-ts-lib-v2.3.14
[2.3.13]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.12...core-ts-lib-v2.3.13
[2.3.12]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.11...core-ts-lib-v2.3.12
[2.3.11]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.10...core-ts-lib-v2.3.11
[2.3.10]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.9...core-ts-lib-v2.3.10
[2.3.9]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.8...core-ts-lib-v2.3.9
[2.3.8]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.7...core-ts-lib-v2.3.8
[2.3.7]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.6...core-ts-lib-v2.3.7
[2.3.6]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.5...core-ts-lib-v2.3.6
[2.3.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.4...core-ts-lib-v2.3.5
[2.3.4]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.3...core-ts-lib-v2.3.4
[2.3.3]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.3.2...core-ts-lib-v2.3.3
[2.3.2]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.2.14...core-ts-lib-v2.3.2
[2.2.14]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.2.13...core-ts-lib-v2.2.14
[2.2.13]: https://github.com/aneuhold/ts-libs/compare/core-ts-lib-v2.2.12...core-ts-lib-v2.2.13
[2.2.12]: https://github.com/aneuhold/ts-libs/releases/tag/core-ts-lib-v2.2.12
