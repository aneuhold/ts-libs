import { z } from 'zod';

/**
 * Zod schema for the environment configuration pulled in for the current
 * environment from the GitHub repository.
 */
export const ConfigSchema = z.object({
  someKey: z.string(),
  mongoRootUsername: z.string(),
  mongoRootPassword: z.string(),
  mongoUrl: z.string(),
  /** Secret used to sign JWT access tokens. */
  jwtAccessSecret: z.string(),
  /** `Authorization` header value the workout RevenueCat project's webhook sends. */
  revenueCatWorkoutWebhookAuthHeader: z.string(),
  /** Secret API key for the workout RevenueCat project's REST API. */
  revenueCatWorkoutSecretApiKey: z.string(),
  /** Test user credentials for e2e tests. */
  testUserInfo: z.object({
    userName: z.string(),
    password: z.string()
  })
});

/**
 * The environment configuration that is pulled in for the current environment
 * from the GitHub repository.
 */
type Config = z.infer<typeof ConfigSchema>;

/**
 * The environment that configuration is loaded for.
 */
export type ConfigEnv = 'local' | 'dev' | 'prod';

export type { Config as default };
