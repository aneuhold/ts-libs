# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## 🔖 [4.0.6] (2026-12-19)

### ✅ Added

- Added `updatedAfter` to workout get options, which returns only documents (soft-deleted included) with a `lastUpdatedDate` later than the given date.
- Added `syncDate` to `ProjectWorkoutPrimaryOutput`, the server time up to which the response is current.
- Exported the `ProjectWorkoutPrimaryEndpointGetOptionsBase` type.

### 🏗️ Changed

- Every workout get option except `exerciseCTOs` and `muscleGroupVolumeCTOs` now uses `ProjectWorkoutPrimaryEndpointGetOptionsBase` (`all` and `updatedAfter`), replacing the per-type filters such as `objectFilter`, `active`, `completed`, and date range options.

## 🔖 [4.0.5] (2026-12-12)

### 🏗️ Changed

- Updated dependencies: `@aneuhold/core-ts-lib` to `^2.4.12` and `@aneuhold/core-ts-db-lib` to `^5.1.3`.

## 🔖 [4.0.4] (2026-11-21)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` dependency to 5.1.2.

## 🔖 [4.0.3] (2026-11-11)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` dependency to 5.1.1.
- Updated `@aneuhold/core-ts-lib` dependency to 2.4.11.

## 🔖 [4.0.2] (2026-11-06)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` dependency to 5.1.0.

## 🔖 [4.0.1] (2026-10-20)

### ✅ Added

- `userConfig` option on the workout primary endpoint for getting and updating the requesting user's `WorkoutUserConfig`, and `userConfig` in its output.
- `AdminInput.update.workoutUserConfigs` for updating workout user configs.
- `AdminInput.update.sync` for syncing a user's workout entitlements from the purchase provider.
- `workoutUserConfig` in `AdminOutputUserDetail`.

## 🔖 [4.0.0] (2026-10-12)

### ✅ Added

- `APIErrorCode` enum (exported from the browser entry point) naming the specific failure behind an unsuccessful `APIResponse`.
- `APIResponse` has a required `statusCode` field and an optional `errorCode` field.

### 🏗️ Changed

- *Breaking Change:* `APIResponse` now requires `statusCode`, and `GCloudAPIService` treats responses without a numeric `statusCode` as invalid.
- *Breaking Change:* `GCloudAPIService` treats a response whose `errorCode` is not an `APIErrorCode` value as invalid.
- `GCloudAPIService` requests time out after 30 seconds and reject on timeout or transport failure.
- A response body that cannot be read, decoded, or validated now decodes to an unsuccessful `APIResponse` with the HTTP status and `APIErrorCode.InvalidAPIResponseShape`.

## 🔖 [3.0.47] (2026-09-19)

### ✅ Added

- Added the `IAPIBackend` interface, describing the backend that `APIService` delegates its calls to.
- Added `APIService.setBackend()` static method to install a custom `IAPIBackend`, replacing the default `GCloudAPIService` backend.

## 🔖 [3.0.46] (2026-09-18)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` to `^5.0.15` and `@aneuhold/core-ts-lib` to `^2.4.10`.

## 🔖 [3.0.44] (2026-08-30)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` to `^5.0.13`.

## 🔖 [3.0.43] (2026-08-14)

### 🏗️ Changed

- Updated `bson` to `^7.3.1`.
- Updated `@aneuhold/core-ts-db-lib` to `^5.0.12` and `@aneuhold/core-ts-lib` to `^2.4.8`.

## 🔖 [3.0.42] (2026-08-13)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` to `^5.0.11` and `@aneuhold/core-ts-lib` to `^2.4.7`.

## 🔖 [3.0.41] (2026-07-23)

### ✅ Added

- Added `APIService.setOnAuthExpired()` and `GCloudAPIService.setOnAuthExpired()` to register a callback that fires when a session cannot be recovered from a 401, so consumers can clear stored tokens and prompt re-login.
- Added the `OnAuthExpiredCallback` and `OnTokensRefreshedCallback` types to `AuthRefreshToken.ts`.

### 🩹 Fixed

- Fixed 401 handling in `GCloudAPIService` so a request with no refresh token, a failed token refresh, or a post-refresh retry that is still a 401 all report expired auth instead of silently returning the unauthorized response.

## 🔖 [3.0.40] (2026-06-19)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` to `^5.0.10` and `@aneuhold/core-ts-lib` to `^2.4.6`.

## 🔖 [3.0.39] (2026-06-12)

### 🏗️ Changed

- Renamed service files to use the `.service.ts` naming convention (`APIService.ts` → `API.service.ts`, `GCloudAPIService.ts` → `GCloudAPI.service.ts`).
- Converted `private static` methods to native `#` private class fields in `GCloudAPIService`.

## 🔖 [3.0.38] (2026-05-10)

### 🏗️ Changed

- Changed `AuthDeleteAccountOutput` from `undefined` to `Record<string, never>` to better represent an empty object response.
- Updated `GCloudAPIService.authDeleteAccount()` and `APIService.deleteAccount()` return types to `APIResponse<AuthDeleteAccountOutput>`.

## 🔖 [3.0.37] (2026-05-10)

### ✅ Added

- Added `AuthDeleteAccountInput` and `AuthDeleteAccountOutput` types for the `auth/deleteAccount` endpoint.
- Added `APIService.deleteAccount()` static method to permanently delete the authenticated user and all associated data.
- Added `GCloudAPIService.authDeleteAccount()` static method calling the `auth/deleteAccount` endpoint.
- Exported `AuthDeleteAccountInput` and `AuthDeleteAccountOutput` from the browser entry point.

## 🔖 [3.0.36] (2026-04-22)

### 🏗️ Changed

- Updated `@aneuhold/core-ts-db-lib` to `^5.0.8` and `@aneuhold/local-npm-registry` devDependency to `^0.2.32`.

## 🔖 [3.0.35] (2026-04-21)

### 🏗️ Changed

- `GCloudAPIService.call` and `fetchAndDecode` are now typed with both `TInput` and `TOutput` type parameters for stricter input typing.
- `GCloudAPIService.decodeResponse` now validates the response shape with an `isAPIResponseShape` type guard instead of an unsafe cast. On failures it still returns an `APIResponse<T>` with `data` populated (as an empty object cast to `T`) so the response contract is preserved.

## 🔖 [3.0.34] (2026-04-17)

### 🏗️ Changed

- Updated dependency on `@aneuhold/core-ts-db-lib` to `^5.0.6`.

## 🔖 [3.0.33] (2026-04-15)

### 🏗️ Changed

- Updated dependency on `@aneuhold/core-ts-db-lib` to `^5.0.5`.

## 🔖 [3.0.32] (2026-03-26)

### ✅ Added

- Added `Admin` types (`AdminInput`, `AdminOutput`, `AdminOutputUserDetail`, `AdminOutputUserDocumentCounts`) for the super-admin API endpoint.
- Added `APIService.callAdminAPI` method and `GCloudAPIService.admin` method for calling the admin endpoint.
- Exported new Admin types from the browser entry point.

### 🏗️ Changed

- `ProjectDashboardOptions.delete.tasks` changed from `DashboardTask[]` to `UUID[]` (pass IDs instead of full documents).
- Updated dependency on `@aneuhold/core-ts-db-lib` to `^5.0.4`.

## 🔖 [3.0.31] (2026-03-20)

### 🏗️ Changed

- Updated dependency on `@aneuhold/core-ts-db-lib` to `^5.0.3`.

### 🔥 Removed

- Removed `apiKey` field from `AuthValidateUserOutput.userInfo`.
- Removed deprecated `apiKey` field from `WebSocketHandshakeAuth`.
- Removed deprecated `apiKey` field from `ProjectDashboardInput` and `ProjectWorkoutPrimaryInput`.

## 🔖 [3.0.30] (2026-03-19)

### ✅ Added

- Added required `project: ProjectName` field to `AuthValidateUserInput`.

### 🏗️ Changed

- Updated dependency on `@aneuhold/core-ts-db-lib` to `^5.0.2`.

## 🔖 [3.0.29] (2026-03-18)

### 🏗️ Changed

- `ProjectDashboardInput.apiKey` is now optional and deprecated; use JWT access token via `Authorization` header instead.
- `ProjectWorkoutPrimaryInput.apiKey` is now optional and deprecated; use JWT access token via `Authorization` header instead.

## 🔖 [3.0.28] (2026-03-15)

### ✅ Added

- Added `AuthRefreshToken` types (`AuthRefreshTokenInput`, `AuthRefreshTokenOutput`) for the token refresh endpoint.
- Added `APIService.logout()` to delete the current session's refresh token server-side.
- Added `APIService.setAccessToken()`, `APIService.setRefreshTokenString()`, and `APIService.setOnTokensRefreshed()` for JWT token management.
- `GCloudAPIService` now automatically retries requests after refreshing tokens on 401 responses.
- `GCloudAPIService` attaches a `Bearer` `Authorization` header to all requests when an access token is set.

### 🏗️ Changed

- `AuthValidateUserInput` now accepts an optional `googleCredentialToken` for Google sign-in, with `userName` and `password` made optional to support both auth flows.
- `AuthValidateUserOutput` now includes optional `accessToken` and `refreshTokenString` fields.

## 🔖 [3.0.27] (2026-03-13)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^5.0.0` and `@aneuhold/core-ts-lib@^2.4.2`.

## 🔖 [3.0.26] (2026-03-12)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.15`.

## 🔖 [3.0.25] (2026-03-07)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.14`.

## 🔖 [3.0.24] (2026-02-28)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.13`.

## 🔖 [3.0.23] (2026-02-28)

### ✅ Added

- Added `exerciseCTOs` and `muscleGroupVolumeCTOs` fetch options to `ProjectWorkoutPrimaryEndpointOptions`.
- Added `exerciseCTOs` and `muscleGroupVolumeCTOs` output fields to `ProjectWorkoutPrimaryOutput`.

### 🏗️ Changed

- Updated `tsconfig.json` to exclude the `lib` directory from TypeScript compilation.

## 🔖 [3.0.22] (2026-02-23)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.11`.

## 🔖 [3.0.21] (2026-02-23)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.10`.

## 🔖 [3.0.20] (2026-02-22)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.9`.

## 🔖 [3.0.19] (2026-02-22)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.8` and `@aneuhold/core-ts-lib@^2.4.0`.

## 🔖 [3.0.18] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.7`.

## 🔖 [3.0.17] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.6` and `@aneuhold/local-npm-registry@^0.2.26`.

## 🔖 [3.0.16] (2026-02-21)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.1.5`, `@aneuhold/core-ts-lib@^2.3.18`, and `@aneuhold/local-npm-registry@^0.2.25`.

## 🔖 [3.0.15] (2026-02-20)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.4`.

## 🔖 [3.0.14] (2026-02-17)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.3`.

## 🔖 [3.0.13] (2026-02-15)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.2`.

## 🔖 [3.0.12] (2026-02-07)

### ✅ Added

- Added new workout API types and endpoint: `ProjectWorkoutPrimaryInput`, `ProjectWorkoutPrimaryOutput`, and related types under `src/types/project/workout/`.
- Added `APIService.callWorkoutAPI()` and `GCloudAPIService.projectWorkout()` for workout endpoint integration.
- Added WebSocket types for workout events: `WorkoutWebSocketClientToServerEvents`, `WorkoutWebSocketServerToClientEvents`.

### 🏗️ Changed

- Refactored dashboard types: moved `DashboardConfig` and `ProjectDashboard` types to `src/types/project/dashboard/`.
- Updated all imports and exports to use new dashboard/workout type locations for improved organization.
- Updated API and GCloudAPI services to use new type paths and support workout endpoint.

### 🩹 Fixed

- Fixed type references and imports for dashboard and workout types throughout the codebase.

### 🔥 Removed

- Removed old dashboard type files from root of `src/types` (now under `project/dashboard/`).

## 🔖 [3.0.11] (2026-02-06)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.1.1`.

### 🩹 Fixed

- No direct code changes; version bump for compatibility with new major versions of dependencies.

## 🔖 [3.0.10] (2026-02-06)

### ✅ Added

- Added `check` script (`tsc --noEmit`) to run TypeScript checks locally and in CI.

### 🏗️ Changed

- Bumped package version to `3.0.10` and updated dev scripts for type checking.

## 🔖 [3.0.9] (2025-12-21)

### 🏗️ Changed

- Changed `GCloudAPIService.defaultUrl` to `https://api.antonneuhold.com/` (was `gcloud-backend-926119935605.us-west1.run.app`).

## 🔖 [3.0.8] (2025-12-14)

### ✅ Added

- Added `APIService.getCurrentAPIUrl()` to retrieve the current API base URL.

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^4.0.4`, `@aneuhold/core-ts-lib@^2.3.16`, and `@aneuhold/local-npm-registry@^0.2.23`.

## 🔖 [3.0.7] (2025-12-14)

### ✅ Added

- Added websocket types for dashboard communication

### 🏗️ Changed

- Updated dependencies for compatibility

## 🔖 [3.0.6] (2025-12-13)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.0.2` for latest schema and validation improvements.

## 🔖 [3.0.5] (2025-12-08)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^4.0.1` for latest schema and validation improvements.

## 🔖 [3.0.4] (2025-12-07)

### 🏗️ Changed

- Updated all type imports to use `import type` for improved clarity and build performance.
- Updated dev dependencies for compatibility: `prettier`, `tsx`, and `vitest`.
- Minor refactor in `AuthValidateUser.ts` and `ProjectDashboard.ts` to use explicit type-only imports.

## 🔖 [3.0.3] (2025-12-07)

### 🏗️ Changed

- Updated dependencies: now requires `@aneuhold/core-ts-db-lib@^3.0.3`, `@aneuhold/core-ts-lib@^2.3.13`, and `@aneuhold/local-npm-registry@^0.2.20`.

## 🔖 [3.0.2] (2025-12-03)

### ✅ Added

- New unit tests for `GCloudAPIService` covering API calls, date parsing, and error handling.
- Added types: `AuthCheckPasswordInput`, `AuthCheckPasswordOutput`, `AuthValidateUserInput`, `AuthValidateUserOutput`, and `ProjectDashboardInput`/`Output` to `src/types/`.

### 🏗️ Changed

- API service now uses JSON for requests/responses instead of BSON.
- Refactored APIService and GCloudAPIService to use new type locations and improved error handling.
- Updated dependencies: now requires `@aneuhold/core-ts-api-lib@^3.0.2`, `@aneuhold/core-ts-lib@^2.3.12`, and `@aneuhold/local-npm-registry@^0.2.19`.
- Development dependencies updated for compatibility: `@types/node`, `prettier`, `rimraf`, and `vitest`.

### 🔥 Removed

- Removed Digital Ocean function classes and related service files from `src/services/DOFunctionService/`.
- Removed legacy test utilities and example function files.

## 🔖 [3.0.1] (2025-11-26)

### 🏗️ Changed

- Updated dependency: now requires `@aneuhold/core-ts-db-lib@^3.0.1` and `@aneuhold/local-npm-registry@^0.2.18`.

### 🏗️ Changed

_Breaking Change:_ Updated all dependencies to require `@aneuhold/core-ts-db-lib@^3.0.0` and `@aneuhold/core-ts-lib@^2.3.11`.
Updated build scripts and exports for compatibility with new dependency versions.
No direct code changes; version bump for compatibility.

## 🔖 [2.2.8] (2025-11-09)

### 🏗️ Changed

- Refactored all service, function, and test files to use `import type` for type-only imports, improving build performance and clarity.
- Updated internal imports to separate type and value imports from dependencies and internal modules.
- No breaking changes; all updates are internal refactors for TypeScript best practices.

## 🔖 [2.2.7] (2025-11-08)

### 🏗️ Changed

- Refactored `APIService.validateUser` to use `GCloudAPIService` directly (removes dependency on DOFunctionService)
- Renamed `setDashboardAPIUrl` to `setAPIUrl` for clarity and updated JSDoc
- Set default base URL for GCloud API in `GCloudAPIService`
- Moved user validation logic to `GCloudAPIService.authValidateUser`

## 🔖 [2.2.6] (2025-11-07)

### 🏗️ Changed

- Updated package.json: added `unpub:local` script for local unpublishing
- Changed `main` and `types` fields to use browser entry points
- Removed unused `module` field from package.json

## 🔖 [2.2.5] (2025-11-04)

### 🏗️ Changed

- Switched `GCloudAPIService` to use BSON serialization for requests and responses
- Updated request and response `Content-Type` headers to `application/octet-stream`
- Added private `decodeResponse` helper for decoding API responses
- Improved error handling for non-BSON responses in `GCloudAPIService`

## 🔖 [2.2.5] (2025-11-04)

### ✅ Added

- New browser-safe bundle: added src/browser.ts and updated exports for browser/node compatibility.

### 🏗️ Changed

- Refactored exports in package.json for browser/node/default support.
- Marked package as side-effect free in package.json ("sideEffects": false).
- Refactored src/index.ts to re-export from browser.ts.

## 🔖 [2.2.1] (2025-09-08)

### ✅ Added

- Added new automation URL `lowLightsUpstairs` to `DashboardConfig.automationUrls` type.

## 🔖 [2.2.0] (2025-07-12)

### ✅ Added

- Added new `APIResponse<T>` generic type for standardized API responses
- Added `GCloudAPIService` for interacting with Google Cloud API endpoints
- Added `gcloudBackendUrl` field to `DashboardConfig` type

### 🏗️ Changed

- _Breaking Change:_ Replaced `DOFunctionCallOutput<T>` with `APIResponse<T>` throughout the codebase
- Updated `APIService.callDashboardAPI()` to use `GCloudAPIService` instead of `DOFunctionService`
- Updated `APIService.setDashboardAPIUrl()` to set URL on `GCloudAPIService`
- Enhanced JSDoc comment for `setDashboardAPIUrl()` to clarify URL format requirements

### 🔥 Removed

- _Breaking Change:_ Removed `DOFunctionCallOutput` type from public exports

## 🔖 [2.1.25] (2025-07-04)

### 🏗️ Changed

- Updated dependencies including @aneuhold/core-ts-lib and @aneuhold/main-scripts

## 🔖 [2.1.24] (2025-06-26)

### 🏗️ Changed

- Added directory field to repository configuration in package.json

## 🔖 [2.1.23] (2025-06-25)

### ✅ Added

- CHANGELOG.md file now included in published package

## 🔖 [2.1.22] (2025-06-19)

### 🏗️ Changed

- Updated dependencies: `@types/node` to ^22.15.32, `eslint` to ^9.29.0, `tsx` to ^4.20.3, `vitest` to ^3.2.4
- Updated package.json scripts and configurations

### 🩹 Fixed

- Fixed GitHub Actions deployment workflow authentication issues
- Added proper GitHub token configuration for git tag creation
- Updated workflow permissions to allow repository write access

<!-- Link References -->
[4.0.6]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.5...core-ts-api-lib-v4.0.6
[4.0.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.4...core-ts-api-lib-v4.0.5
[4.0.4]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.3...core-ts-api-lib-v4.0.4
[4.0.3]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.2...core-ts-api-lib-v4.0.3
[4.0.2]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.1...core-ts-api-lib-v4.0.2
[4.0.1]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v4.0.0...core-ts-api-lib-v4.0.1
[4.0.0]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.47...core-ts-api-lib-v4.0.0
[3.0.47]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.46...core-ts-api-lib-v3.0.47
[3.0.46]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.44...core-ts-api-lib-v3.0.46
[3.0.44]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.43...core-ts-api-lib-v3.0.44
[3.0.43]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.42...core-ts-api-lib-v3.0.43
[3.0.42]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.41...core-ts-api-lib-v3.0.42
[3.0.41]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.40...core-ts-api-lib-v3.0.41
[3.0.40]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.39...core-ts-api-lib-v3.0.40
[3.0.39]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.38...core-ts-api-lib-v3.0.39
[3.0.38]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.37...core-ts-api-lib-v3.0.38
[3.0.37]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.36...core-ts-api-lib-v3.0.37
[3.0.36]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.35...core-ts-api-lib-v3.0.36
[3.0.35]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.34...core-ts-api-lib-v3.0.35
[3.0.34]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.33...core-ts-api-lib-v3.0.34
[3.0.33]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.32...core-ts-api-lib-v3.0.33
[3.0.32]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.31...core-ts-api-lib-v3.0.32
[3.0.31]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.30...core-ts-api-lib-v3.0.31
[3.0.30]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.29...core-ts-api-lib-v3.0.30
[3.0.29]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.28...core-ts-api-lib-v3.0.29
[3.0.28]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.27...core-ts-api-lib-v3.0.28
[3.0.27]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.26...core-ts-api-lib-v3.0.27
[3.0.26]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.25...core-ts-api-lib-v3.0.26
[3.0.25]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.24...core-ts-api-lib-v3.0.25
[3.0.24]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.23...core-ts-api-lib-v3.0.24
[3.0.23]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.22...core-ts-api-lib-v3.0.23
[3.0.22]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.21...core-ts-api-lib-v3.0.22
[3.0.21]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.20...core-ts-api-lib-v3.0.21
[3.0.20]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.19...core-ts-api-lib-v3.0.20
[3.0.19]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.18...core-ts-api-lib-v3.0.19
[3.0.18]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.17...core-ts-api-lib-v3.0.18
[3.0.17]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.16...core-ts-api-lib-v3.0.17
[3.0.16]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.15...core-ts-api-lib-v3.0.16
[3.0.15]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.14...core-ts-api-lib-v3.0.15
[3.0.14]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.13...core-ts-api-lib-v3.0.14
[3.0.13]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.12...core-ts-api-lib-v3.0.13
[3.0.12]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.11...core-ts-api-lib-v3.0.12
[3.0.11]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.10...core-ts-api-lib-v3.0.11
[3.0.10]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.9...core-ts-api-lib-v3.0.10
[3.0.9]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.8...core-ts-api-lib-v3.0.9
[3.0.8]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.7...core-ts-api-lib-v3.0.8
[3.0.7]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.6...core-ts-api-lib-v3.0.7
[3.0.6]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.5...core-ts-api-lib-v3.0.6
[3.0.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.4...core-ts-api-lib-v3.0.5
[3.0.4]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.3...core-ts-api-lib-v3.0.4
[3.0.3]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.2...core-ts-api-lib-v3.0.3
[3.0.2]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v3.0.1...core-ts-api-lib-v3.0.2
[3.0.1]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.8...core-ts-api-lib-v3.0.1
[2.2.8]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.7...core-ts-api-lib-v2.2.8
[2.2.7]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.6...core-ts-api-lib-v2.2.7
[2.2.6]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.5...core-ts-api-lib-v2.2.6
[2.2.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.5...core-ts-api-lib-v2.2.5
[2.2.5]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.1...core-ts-api-lib-v2.2.5
[2.2.1]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.2.0...core-ts-api-lib-v2.2.1
[2.2.0]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.1.25...core-ts-api-lib-v2.2.0
[2.1.25]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.1.24...core-ts-api-lib-v2.1.25
[2.1.24]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.1.23...core-ts-api-lib-v2.1.24
[2.1.23]: https://github.com/aneuhold/ts-libs/compare/core-ts-api-lib-v2.1.22...core-ts-api-lib-v2.1.23
[2.1.22]: https://github.com/aneuhold/ts-libs/releases/tag/core-ts-api-lib-v2.1.22
