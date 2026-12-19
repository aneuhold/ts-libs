import APIService from './services/APIService/API.service.js';
import type { IAPIBackend } from './services/APIService/IAPIBackend.js';
import type {
  AdminInput,
  AdminOutput,
  AdminOutputUserDetail,
  AdminOutputUserDocumentCounts
} from './types/Admin.js';
import { APIErrorCode } from './types/APIErrorCode.js';
import type { APIResponse } from './types/APIResponse.js';
import type { AuthCheckPasswordInput, AuthCheckPasswordOutput } from './types/AuthCheckPassword.js';
import type { AuthDeleteAccountInput, AuthDeleteAccountOutput } from './types/AuthDeleteAccount.js';
import type { AuthValidateUserInput, AuthValidateUserOutput } from './types/AuthValidateUser.js';
import type { DashboardConfig } from './types/project/dashboard/DashboardConfig.js';
import type {
  ProjectDashboardInput,
  ProjectDashboardOptions,
  ProjectDashboardOutput
} from './types/project/dashboard/ProjectDashboard.js';
import type {
  ProjectWorkoutPrimaryEndpointGetOptionsBase,
  ProjectWorkoutPrimaryEndpointOptions,
  ProjectWorkoutPrimaryInput,
  ProjectWorkoutPrimaryOutput
} from './types/project/workout/ProjectWorkout.js';
import type { Translation, Translations } from './types/Translations.js';
import type {
  DashboardWebSocketClientToServerEvents,
  DashboardWebSocketServerToClientEvents,
  WebSocketHandshakeAuth,
  WorkoutWebSocketClientToServerEvents,
  WorkoutWebSocketServerToClientEvents
} from './types/WebSocket.js';

// Export all browser-safe functions and classes from this library
export { APIErrorCode, APIService };

// Export TypeScript types where needed
export type {
  AdminInput,
  AdminOutput,
  AdminOutputUserDetail,
  AdminOutputUserDocumentCounts,
  APIResponse,
  AuthCheckPasswordInput,
  AuthCheckPasswordOutput,
  AuthDeleteAccountInput,
  AuthDeleteAccountOutput,
  AuthValidateUserInput,
  AuthValidateUserOutput,
  DashboardConfig,
  DashboardWebSocketClientToServerEvents,
  DashboardWebSocketServerToClientEvents,
  IAPIBackend,
  ProjectDashboardInput,
  ProjectDashboardOptions,
  ProjectDashboardOutput,
  ProjectWorkoutPrimaryEndpointGetOptionsBase,
  ProjectWorkoutPrimaryEndpointOptions,
  ProjectWorkoutPrimaryInput,
  ProjectWorkoutPrimaryOutput,
  Translation,
  Translations,
  WebSocketHandshakeAuth,
  WorkoutWebSocketClientToServerEvents,
  WorkoutWebSocketServerToClientEvents
};
