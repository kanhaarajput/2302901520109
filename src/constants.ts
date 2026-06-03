import { LogLevel, LogStack } from './types';

export const ALLOWED_STACKS: Set<LogStack> = new Set(['backend', 'frontend']);

export const ALLOWED_LEVELS: Set<LogLevel> = new Set([
  'debug',
  'info',
  'warn',
  'error',
  'fatal',
]);

const SHARED_PACKAGES = ['auth', 'config', 'middleware', 'utils'] as const;

export const BACKEND_PACKAGES = new Set([
  'cache',
  'controller',
  'cron_job',
  'db',
  'domain',
  'handler',
  'repository',
  'route',
  'service',
  ...SHARED_PACKAGES,
]);

export const FRONTEND_PACKAGES = new Set([
  'api',
  'component',
  'hook',
  'page',
  'state',
  'style',
  ...SHARED_PACKAGES,
]);
