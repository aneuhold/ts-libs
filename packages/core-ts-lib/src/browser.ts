import sleep from './helperFunctions/sleep.js';
import type { ILogger } from './interfaces/ILogger.js';
import type { ISpan, ITracer } from './interfaces/ITracer.js';
import ArrayService from './services/Array.service.js';
import DateService from './services/DateService/Date.service.js';
import { DR } from './services/DR.js';
import StringService from './services/String.service.js';
import type { DeepPartial } from './types/DeepPartial.js';
import type { JsonWithVersionProperty } from './types/JsonWithVersionProperty.js';
import { isJsonWithVersionProperty } from './types/JsonWithVersionProperty.js';
import type { PackageJson, PackageJsonWithoutVersion } from './types/PackageJson.js';
import { isPackageJson, isPackageJsonWithoutVersion } from './types/PackageJson.js';
import { VersionType } from './types/VersionType.js';
import ErrorUtils from './utils/ErrorUtils.js';
import JsonUtils from './utils/JsonUtils.js';
import NoopLogger from './utils/NoopLogger.js';
import NoopTracer from './utils/NoopTracer.js';
import TestUtils from './utils/TestUtils.js';

// Export all browser-safe functions and classes from this library
export {
  ArrayService,
  DateService,
  DR,
  ErrorUtils,
  isJsonWithVersionProperty,
  isPackageJson,
  isPackageJsonWithoutVersion,
  JsonUtils,
  NoopLogger,
  NoopTracer,
  sleep,
  StringService,
  TestUtils,
  VersionType
};

// Export TypeScript types where needed
export type {
  DeepPartial,
  ILogger,
  ISpan,
  ITracer,
  JsonWithVersionProperty,
  PackageJson,
  PackageJsonWithoutVersion
};
