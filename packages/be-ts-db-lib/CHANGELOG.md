# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## 🔖 [4.2.45] (2026-12-19)

### ✅ Added

- Added `BaseRepositoryWithAuditDates`, which sets `lastUpdatedDate` on insert and update, preserves `createdDate`, and soft-deletes by setting `deletedDate`.
- Added `getListWithFilterIncludingDeleted` to audit-date repositories to read soft-deleted documents.
- Added an `insertMany` listener to repository subscriptions.

### 🏗️ Changed

- *Breaking Change:* Renamed `BaseRepository.delete` to `deleteOne` and `BaseRepository.update` to `updateOne`.
- *Breaking Change:* `BaseRepository.get` and the default filter now take a MongoDB `Filter` instead of a `DeepPartial`/`Partial`.
- *Breaking Change:* Repository subscription types are now keyed on the repository type instead of the document type.
- Workout repositories now soft-delete and track audit dates, and deleting a user also cleans up workout sessions, session exercises, and sets.
- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.31` and `@aneuhold/core-ts-db-lib@^5.1.4`.

## 🔖 [4.2.44] (2026-12-12)

### 🏗️ Changed

- Upgraded `@aneuhold/eslint-config` to `^3.1.0` and updated `@aneuhold/core-ts-lib`, `@aneuhold/core-ts-db-lib`, and `@aneuhold/be-ts-lib` to their latest versions.

### 🔥 Removed

- Removed the unused `ObjectSchemaState` enum from `BaseValidator.ts`.

## 🔖 [4.2.43] (2026-11-21)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` dependency to 3.1.29.
- Updated `@aneuhold/core-ts-db-lib` dependency to 5.1.2.

## 🔖 [4.2.42] (2026-11-11)

### ✅ Added

- `WorkoutMuscleGroupRepository.buildMuscleGroupVolumeCTOsForUser` now populates `exerciseCount` on each `mesocycleHistory` entry.

### 🏗️ Changed

- `mesocycleHistory` from `buildMuscleGroupVolumeCTOsForUser` is ordered with the most recently completed mesocycle first.
- Updated `@aneuhold/be-ts-lib` dependency to 3.1.28.
- Updated `@aneuhold/core-ts-db-lib` dependency to 5.1.1.
- Updated `@aneuhold/core-ts-lib` dependency to 2.4.11.

## 🔖 [4.2.41] (2026-11-06)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` dependency to 3.1.27 and `@aneuhold/core-ts-db-lib` dependency to 5.1.0.

## 🔖 [4.2.40] (2026-10-20)

### ✅ Added

- `WorkoutUserConfigRepository` for `WorkoutUserConfig` documents, with `getForUser`. A config is created for each new user with workout access and deleted with the user.
- `WorkoutUserConfigValidator`, included in `DbSchemaUpdater`. It deletes configs without a valid user and inserts missing configs for users with workout access.

### 🏗️ Changed

- The Dashboard user config validation now also inserts missing configs for users with dashboard access.

### 🩹 Fixed

- `BaseRepository` no longer sets up subscribers or creates multiple collection connections when `getCollection` is called concurrently.
- `BaseRepository.insertMany` returns an empty array for an empty list instead of throwing, so user insert listeners no longer fail when no inserted user needs a config.
- `runStandardValidationForRepository` only logs missing document results for validators that check for missing documents.

## 🔖 [4.2.39] (2026-10-12)

### ✅ Added

- `BaseRepository.insertManyIfAbsent` inserts only documents whose `_id` is not already present, leaves existing documents unchanged, and returns only the newly inserted documents, so repeating the same insert is safe. Insert subscribers run for the inserted documents only.
- The workout and dashboard repositories record touched doc types and affected user IDs for `insertManyIfAbsent`. `DashboardTaskRepository` also records `sharedWith` users, and `DashboardUserConfigRepository` adds the config's user to each collaborator's config.

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` dependency to the latest version.

## 🔖 [4.2.38] (2026-09-19)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.24`.

## 🔖 [4.2.37] (2026-09-18)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.23`, `@aneuhold/core-ts-db-lib` to `^5.0.15`, and `@aneuhold/core-ts-lib` to `^2.4.10`.

## 🔖 [4.2.35] (2026-08-30)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.21` and `@aneuhold/core-ts-db-lib` to `^5.0.13`.

## 🔖 [4.2.34] (2026-08-14)

### 🏗️ Changed

- Updated `google-auth-library` to `^11.0.0`, `mongodb` to `^7.5.0`, `uuid` to `^14.0.1`, `bson` to `^7.3.1`, and `zod` to `^4.4.3`.
- Updated `@aneuhold/be-ts-lib` to `^3.1.20`, `@aneuhold/core-ts-db-lib` to `^5.0.12`, and `@aneuhold/core-ts-lib` to `^2.4.8`.

## 🔖 [4.2.33] (2026-08-13)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.19`, `@aneuhold/core-ts-db-lib` to `^5.0.11`, and `@aneuhold/core-ts-lib` to `^2.4.7`.

## 🔖 [4.2.32] (2026-07-23)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.18`.

## 🔖 [4.2.31] (2026-06-19)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.17`, `@aneuhold/core-ts-db-lib` to `^5.0.10`, and `@aneuhold/core-ts-lib` to `^2.4.6`.

## 🔖 [4.2.30] (2026-06-12)

### 🏗️ Changed

- Renamed service files to use the `.service.ts` naming convention (e.g. `GoogleAuthService.ts` → `GoogleAuth.service.ts`, `MigrationService.ts` → `Migration.service.ts`, `RepoSubscriptionService.ts` → `RepoSubscription.service.ts`, `DemoAccountsService.ts` → `DemoAccounts.service.ts`).
- Converted `private static` methods and properties to native `#` private class fields across `BaseRepository`, `UserRepository`, `DashboardBaseRepository`, `WorkoutBaseRepository`, and all dashboard and workout repository singletons.

## 🔖 [4.2.29] (2026-05-17)

### ✅ Added

- Added `get:userWorkoutHistory` script to print a user's full workout history (mesocycles, microcycles, sessions, exercises, and sets) in a hierarchical text format.
- Added `get:userWorkoutVolumeLandmarks` script to print estimated MEV/MAV/MRV volume landmarks per muscle group for a user.

### 🩹 Fixed

- Fixed a bug in `WorkoutMuscleGroupRepository` where sets were counted against both primary and secondary muscle groups when building volume landmark CTOs; sets are now attributed only to primary muscle groups.

## 🔖 [4.2.28] (2026-05-10)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.15`.

## 🔖 [4.2.27] (2026-05-10)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.14`.

## 🔖 [4.2.26] (2026-04-22)

### 🏗️ Changed

- Updated `@aneuhold/be-ts-lib` to `^3.1.13`, `@aneuhold/core-ts-db-lib` to `^5.0.8`, and `@aneuhold/local-npm-registry` devDependency to `^0.2.32`.

## 🔖 [4.2.25] (2026-04-21)

### 🏗️ Changed

- `BaseRepository` methods now carry `eslint-disable consistent-type-assertions` comments to document the intentional type assertions required by the MongoDB driver's generic types.
- `WorkoutExerciseRepository` and `WorkoutMuscleGroupRepository` now use typed `Map` keys directly instead of casting `_id as string` when performing lookups.
- Test files updated to remove unsafe casts, replacing them with type guards or cleaner assertion patterns.

## 🔖 [4.2.24] (2026-04-17)

### 🏗️ Changed

- Updated dependencies on `@aneuhold/be-ts-lib` to `^3.1.11` and `@aneuhold/core-ts-db-lib` to `^5.0.6`.

## 🔖 [4.2.23] (2026-04-15)

### ✅ Added

- `WorkoutExerciseRepository.buildExerciseCTOs` now runs a third parallel aggregation pipeline to populate `lastSessionExercise`/`lastSessionSets` from the true latest completed session (any cycle type, including deloads and free-form).

### 🏗️ Changed

- Repository now populates `lastAccumulationSessionExercise`/`lastAccumulationSessionSets` alongside `lastSessionExercise`/`lastSessionSets` in each `WorkoutExerciseCTO`.
- Updated dependencies on `@aneuhold/be-ts-lib` to `^3.1.10` and `@aneuhold/core-ts-db-lib` to `^5.0.5`.

## 🔖 [4.2.22] (2026-03-26)

### 🏗️ Changed

- Refactored `MigrationService` to migrate `DashboardUserConfig` records instead of `User.projectAccess` fields; now backfills `enableAdminPage` and `enabledFeatures.adminPage` with safe defaults.
- Updated dependencies on `@aneuhold/be-ts-lib` to `^3.1.9` and `@aneuhold/core-ts-db-lib` to `^5.0.4`.

## 🔖 [4.2.21] (2026-03-20)

### 🏗️ Changed

- `GoogleAuthService.verifyAndFindUser` and `verifyAndFindOrCreateUser` no longer return `apiKey` in their result.
- Updated dependencies on `@aneuhold/be-ts-lib` to `^3.1.8` and `@aneuhold/core-ts-db-lib` to `^5.0.3`.

### 🔥 Removed

- Removed `ApiKeyRepository` class, its tests, and its subscriber registration in `UserRepository`.
- Removed `ApiKeyValidator` class and its usage in `DbSchemaUpdater`.

## 🔖 [4.2.20] (2026-03-19)

### ✅ Added

- Added `GoogleAuthService.verifyAndFindUser` method that returns `null` when no matching user exists (does not create one).

### 🏗️ Changed

- Refactored `GoogleAuthService`: extracted private `verifyToken` helper and restructured `verifyAndFindOrCreateUser` to delegate to `verifyAndFindUser`.
- Refactored `MigrationService` to fill in missing `projectAccess` fields with safe defaults instead of patching `refreshTokenHashes`.
- Updated dependencies on `@aneuhold/be-ts-lib` to `^3.1.7` and `@aneuhold/core-ts-db-lib` to `^5.0.2`.

## 🔖 [4.2.19] (2026-03-18)

### ✅ Added

- Added `UserRepository.getUserByRefreshTokenHash()` to look up a user by a SHA-256 hashed refresh token stored in `auth.refreshTokenHashes`.

### 🏗️ Changed

- `MigrationService` updated to backfill `auth.refreshTokenHashes` for users missing the field; removed the previous large ObjectId-to-UUID migration logic.

## 🔖 [4.2.18] (2026-03-15)

### ✅ Added

- Added `GoogleAuthService` which verifies Google ID tokens and finds or creates the associated user, including email-based account linking.
- Added `google-auth-library` dependency for Google OAuth token verification.

### 🏗️ Changed

- `BaseRepository.get()` filter parameter type changed from `Partial<T>` to `DeepPartial<T>` to allow filtering on nested fields.

## 🔖 [4.2.17] (2026-03-13)

### 🏗️ Changed

- `WorkoutExerciseRepository` now fetches all sets from the last session exercise (not just the first) to populate `lastSessionSets` via an updated MongoDB aggregation pipeline.
- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.4` and `@aneuhold/core-ts-db-lib@^5.0.0`.

## 🔖 [4.2.16] (2026-03-12)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.3` and `@aneuhold/core-ts-db-lib@^4.1.15`.

## 🔖 [4.2.15] (2026-03-07)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.2` and `@aneuhold/core-ts-db-lib@^4.1.14`.

## 🔖 [4.2.14] (2026-02-28)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.1` and `@aneuhold/core-ts-db-lib@^4.1.13`.

## 🔖 [4.2.13] (2026-02-28)

### ✅ Added

- Added `WorkoutExerciseRepository.buildExerciseCTOsForUser()` to build `WorkoutExerciseCTO` objects for all of a user's exercises using parallel MongoDB aggregation pipelines (exercise + equipment + best calibration + best set; last accumulation session + first set).
- Added `WorkoutMuscleGroupRepository.buildMuscleGroupVolumeCTOsForUser()` to build `WorkoutMuscleGroupVolumeCTO` objects for all of a user's muscle groups using a volume aggregation pipeline across completed mesocycles.

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.1.0`, `@aneuhold/core-ts-db-lib@^4.1.12`, and `@aneuhold/core-ts-lib@^2.4.1`.

## 🔖 [4.2.12] (2026-02-23)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.22` and `@aneuhold/core-ts-db-lib@^4.1.11`.

## 🔖 [4.2.11] (2026-02-23)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.21` and `@aneuhold/core-ts-db-lib@^4.1.10`.

## 🔖 [4.2.10] (2026-02-22)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.9`.

## 🔖 [4.2.9] (2026-02-22)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.19`, `@aneuhold/core-ts-db-lib@^4.1.8`, and `@aneuhold/core-ts-lib@^2.4.0`.

## 🔖 [4.2.8] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.18` and `@aneuhold/core-ts-db-lib@^4.1.7`.

## 🔖 [4.2.7] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.17`, `@aneuhold/core-ts-db-lib@^4.1.6`, and `@aneuhold/local-npm-registry@^0.2.26`.

## 🔖 [4.2.6] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.16`, `@aneuhold/core-ts-db-lib@^4.1.5`, `@aneuhold/core-ts-lib@^2.3.18`, and `@aneuhold/local-npm-registry@^0.2.25`.

## 🔖 [4.2.5] (2026-02-20)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.15` and `@aneuhold/core-ts-db-lib@^4.1.4`.

## 🔖 [4.2.4] (2026-02-17)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.14` and `@aneuhold/core-ts-db-lib@^4.1.3`.

### 🔥 Removed

- Removed outdated `WORKOUT_IMPLEMENTATION_PLAN.md` documentation file.

## 🔖 [4.2.3] (2026-02-15)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.13` and `@aneuhold/core-ts-db-lib@^4.1.2`.

## 🔖 [4.2.2] (2026-02-07)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/be-ts-lib@^3.0.12`.
- Enhanced workout validators to support pending document creation via new `DbOperationMetaData` parameter (microcycle, session, session exercise, set validators).
- Improved error handling and validation logic for workout document relationships.

## 🔖 [4.2.1] (2026-02-06)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/be-ts-lib@^3.0.11`.

### 🩹 Fixed

- No direct code changes; version bump for compatibility with new major versions of dependencies.

## 🔖 [4.2.0] (2026-02-06)

### ✅ Added

- Added Phase 5 repository implementations and several additional repositories for dashboard and workout domains.
- Added new validators and lifecycle tests to improve data integrity and repository behavior.
- Added listeners for user repository events to support reactive workflows.

### 🏗️ Changed

- Cleaned up repository implementations and subscriber logic; refactored tests to run faster and more reliably.
- Added `check` script (`tsc --noEmit`) to package.json for TypeScript checks.

### 🩹 Fixed

- Fixed test configuration issues and various repository logic bugs uncovered during refactors and new tests.

## 🔖 [4.1.2] (2025-12-21)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/be-ts-lib@^3.0.9`.

## 🔖 [4.1.1] (2025-12-14)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.8`, `@aneuhold/core-ts-db-lib@^4.0.4`, `@aneuhold/core-ts-lib@^2.3.16`, and `@aneuhold/local-npm-registry@^0.2.23`.

## 🔖 [4.1.0] (2025-12-14)

### ✅ Added

- Added doc caching and retrieval strategy to repositories
- Created base user ID repository for dashboard

### 🏗️ Changed

- Updated test scripts to include coverage
- Updated dependencies for compatibility

### 🩹 Fixed

- Fixed import paths in dashboard repositories

## 🔖 [4.0.2] (2025-12-13)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.6` and `@aneuhold/core-ts-db-lib@^4.0.2` for latest schema and validation improvements.

## 🔖 [4.0.1] (2025-12-08)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.0.1` for latest schema and validation improvements.

## 🔖 [4.0.0] (2025-12-07)

### ✅ Added

- Added Zod-based schemas and validation for all document and repository types.
- Added new tests for repository and validator logic using Zod schemas.

### 🏗️ Changed

- _Breaking Change:_ Migrated all document, repository, and validator code from legacy validation utilities to Zod schemas.
- _Breaking Change:_ All type-only imports now use `import type` for clarity and build performance.
- Refactored repository, service, and validator files to use new Zod-based validation and schemas.
- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.0.0`, `@aneuhold/core-ts-lib@^2.3.14`, `@aneuhold/be-ts-lib@^3.0.4`, `zod@^4.1.13`, and `@aneuhold/local-npm-registry@^0.2.21`.
- Updated dev dependencies for compatibility: `prettier`, `tsx`, and `vitest`.
- Improved test coverage for partial updates and edge cases in repositories.

### 🩹 Fixed

- Fixed issues with partial updates not clearing or preserving fields as expected.
- Fixed bugs in migration and document creation logic for user-related entities.

### 🔥 Removed

- _Breaking Change:_ Removed all legacy validation utilities and type-guard helpers in favor of Zod schemas.
- Removed unused files and legacy test utilities.

## 🔖 [3.0.4] (2025-12-07)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.3`, `@aneuhold/core-ts-db-lib@^3.0.3`, `@aneuhold/core-ts-lib@^2.3.13`, and `@aneuhold/local-npm-registry@^0.2.20`.

## 🔖 [3.0.3] (2025-11-29)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/be-ts-lib@^3.0.2`, `@aneuhold/core-ts-db-lib@^3.0.2`, `@aneuhold/core-ts-lib@^2.3.12`, and `@aneuhold/local-npm-registry@^0.2.19`.
- Development dependencies updated for compatibility: `@types/node`, `prettier`, `rimraf`, and `vitest`.
- Migration logic in `MigrationService` refactored to delete legacy documents (ObjectId) instead of migrated documents (string IDs).
- Improved migration mapping and document creation for user-related entities.

## 🔖 [3.0.2] (2025-11-26)

### 🏗️ Changed

- Updated all type signatures and internal logic to use `UUID` instead of `string` for document IDs in repository and migration services.
- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^3.0.1` and `@aneuhold/local-npm-registry@^0.2.18`.

## 🔖 [3.0.1] (2025-11-25)

### 🏗️ Changed

- All dashboard repositories now require `docType` in delete and update queries for stricter document targeting.
- Improved internal filtering in `getAllForUser` and similar methods to use repository-level collection access and default filters.
- Refactored `DashboardUserConfigRepository` to ensure collaborator and userId references always include `docType`.
- Updated migration logic in `MigrationService` for more robust and complete UUID migration, including all dashboard-related document types.
- Added `uuid` as a dependency in `package.json`.

## 🔖 [3.0.0] (2025-11-23)

### 🏗️ Changed

_Breaking Change:_ Migrated all document, repository, and validator code from using `ObjectId` (from `bson`) to native `UUID` (from `crypto`), including all type signatures, constructors, and internal logic.
_Breaking Change:_ Updated all references, tests, and utility functions to use `UUID` instead of `ObjectId`.
Added migration utilities and scripts to support conversion of existing data from `ObjectId` to `UUID v7`.
Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^3.0.0`, `@aneuhold/core-ts-lib@^2.3.11`, and `@aneuhold/be-ts-lib@^3.0.0`.

## 🔖 [2.0.85] (2025-11-09)

### 🏗️ Changed

- Refactored all repository and validator files to use `import type` for type-only imports, improving build performance and clarity.
- Updated internal imports to separate type and value imports from `bson`, `mongodb`, and internal services.
- No breaking changes; all updates are internal refactors for TypeScript best practices.

## 🔖 [2.0.84] (2025-11-08)

### 🏗️ Changed

- Updated dependencies for compatibility and security improvements

## 🔖 [2.0.83] (2025-11-07)

### 🏗️ Changed

- Updated package.json: added `unpub:local` script for local unpublishing
- Removed unused `module` field from package.json

## 🔖 [2.0.82] (2025-11-06)

### 🏗️ Changed

- Marked package as side-effect free in package.json ("sideEffects": false) for improved tree-shaking.

## 🔖 [2.0.81] (2025-10-25)

### 🏗️ Changed

- Updated dependencies in package.json for compatibility and security improvements

## 🔖 [2.0.80] (2025-10-17)

### 🏗️ Changed

- Improved and expanded JSDoc comments and documentation for public types and methods throughout the package

## 🔖 [2.0.79] (2025-08-18)

### ✅ Added

- Added `DemoAccountsService` and `DashboardDemoAccountsService` for seeding demo accounts and demo data for dashboard users
- Utilities to create, reset, and seed demo users with example tasks, collaborators, and user configs
- Shared and non-shared demo task creation logic for onboarding/testing

## 🔖 [2.0.78] (2025-07-04)

### 🏗️ Changed

- Updated dependencies including @aneuhold/core-ts-lib and @aneuhold/main-scripts

## 🔖 [2.0.77] (2025-06-26)

### 🏗️ Changed

- Added directory field to repository configuration in package.json

## 🔖 [2.0.76] (2025-06-25)

### ✅ Added

- CHANGELOG.md file now included in published package

## 🔖 [2.0.75] (2025-06-19)

### 🏗️ Changed

- Updated dependencies: `@types/node` to ^22.15.32, `eslint` to ^9.29.0, `tsx` to ^4.20.3, `vitest` to ^3.2.4
- Updated package.json scripts and configurations

### 🩹 Fixed

- Fixed GitHub Actions deployment workflow authentication issues
- Added proper GitHub token configuration for git tag creation
- Updated workflow permissions to allow repository write access

<!-- Link References -->
[4.2.45]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.44...be-ts-db-lib-v4.2.45
[4.2.44]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.43...be-ts-db-lib-v4.2.44
[4.2.43]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.42...be-ts-db-lib-v4.2.43
[4.2.42]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.41...be-ts-db-lib-v4.2.42
[4.2.41]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.40...be-ts-db-lib-v4.2.41
[4.2.40]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.39...be-ts-db-lib-v4.2.40
[4.2.39]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.38...be-ts-db-lib-v4.2.39
[4.2.38]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.37...be-ts-db-lib-v4.2.38
[4.2.37]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.35...be-ts-db-lib-v4.2.37
[4.2.35]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.34...be-ts-db-lib-v4.2.35
[4.2.34]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.33...be-ts-db-lib-v4.2.34
[4.2.33]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.32...be-ts-db-lib-v4.2.33
[4.2.32]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.31...be-ts-db-lib-v4.2.32
[4.2.31]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.30...be-ts-db-lib-v4.2.31
[4.2.30]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.29...be-ts-db-lib-v4.2.30
[4.2.29]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.28...be-ts-db-lib-v4.2.29
[4.2.28]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.27...be-ts-db-lib-v4.2.28
[4.2.27]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.26...be-ts-db-lib-v4.2.27
[4.2.26]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.25...be-ts-db-lib-v4.2.26
[4.2.25]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.24...be-ts-db-lib-v4.2.25
[4.2.24]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.23...be-ts-db-lib-v4.2.24
[4.2.23]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.22...be-ts-db-lib-v4.2.23
[4.2.22]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.21...be-ts-db-lib-v4.2.22
[4.2.21]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.20...be-ts-db-lib-v4.2.21
[4.2.20]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.19...be-ts-db-lib-v4.2.20
[4.2.19]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.18...be-ts-db-lib-v4.2.19
[4.2.18]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.17...be-ts-db-lib-v4.2.18
[4.2.17]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.16...be-ts-db-lib-v4.2.17
[4.2.16]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.15...be-ts-db-lib-v4.2.16
[4.2.15]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.14...be-ts-db-lib-v4.2.15
[4.2.14]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.13...be-ts-db-lib-v4.2.14
[4.2.13]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.12...be-ts-db-lib-v4.2.13
[4.2.12]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.11...be-ts-db-lib-v4.2.12
[4.2.11]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.10...be-ts-db-lib-v4.2.11
[4.2.10]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.9...be-ts-db-lib-v4.2.10
[4.2.9]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.8...be-ts-db-lib-v4.2.9
[4.2.8]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.7...be-ts-db-lib-v4.2.8
[4.2.7]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.6...be-ts-db-lib-v4.2.7
[4.2.6]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.5...be-ts-db-lib-v4.2.6
[4.2.5]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.4...be-ts-db-lib-v4.2.5
[4.2.4]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.3...be-ts-db-lib-v4.2.4
[4.2.3]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.2...be-ts-db-lib-v4.2.3
[4.2.2]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.1...be-ts-db-lib-v4.2.2
[4.2.1]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.2.0...be-ts-db-lib-v4.2.1
[4.2.0]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.1.2...be-ts-db-lib-v4.2.0
[4.1.2]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.1.1...be-ts-db-lib-v4.1.2
[4.1.1]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.1.0...be-ts-db-lib-v4.1.1
[4.1.0]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.0.2...be-ts-db-lib-v4.1.0
[4.0.2]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.0.1...be-ts-db-lib-v4.0.2
[4.0.1]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v4.0.0...be-ts-db-lib-v4.0.1
[4.0.0]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v3.0.4...be-ts-db-lib-v4.0.0
[3.0.4]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v3.0.3...be-ts-db-lib-v3.0.4
[3.0.3]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v3.0.2...be-ts-db-lib-v3.0.3
[3.0.2]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v3.0.1...be-ts-db-lib-v3.0.2
[3.0.1]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v3.0.0...be-ts-db-lib-v3.0.1
[3.0.0]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.85...be-ts-db-lib-v3.0.0
[2.0.85]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.84...be-ts-db-lib-v2.0.85
[2.0.84]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.83...be-ts-db-lib-v2.0.84
[2.0.83]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.82...be-ts-db-lib-v2.0.83
[2.0.82]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.81...be-ts-db-lib-v2.0.82
[2.0.81]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.80...be-ts-db-lib-v2.0.81
[2.0.80]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.79...be-ts-db-lib-v2.0.80
[2.0.79]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.78...be-ts-db-lib-v2.0.79
[2.0.78]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.77...be-ts-db-lib-v2.0.78
[2.0.77]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.76...be-ts-db-lib-v2.0.77
[2.0.76]: https://github.com/aneuhold/ts-libs/compare/be-ts-db-lib-v2.0.75...be-ts-db-lib-v2.0.76
[2.0.75]: https://github.com/aneuhold/ts-libs/releases/tag/be-ts-db-lib-v2.0.75
