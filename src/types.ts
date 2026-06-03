export type LogStack = 'backend' | 'frontend';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

export type BackendPackage =
  | 'cache'
  | 'controller'
  | 'cron_job'
  | 'db'
  | 'domain'
  | 'handler'
  | 'repository'
  | 'route'
  | 'service'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

export type FrontendPackage =
  | 'api'
  | 'component'
  | 'hook'
  | 'page'
  | 'state'
  | 'style'
  | 'auth'
  | 'config'
  | 'middleware'
  | 'utils';

/**
 * Mapped type to ensure the package matches the stack.
 */
export type LogPackage<T extends LogStack> = T extends 'backend'
  ? BackendPackage
  : T extends 'frontend'
  ? FrontendPackage
  : never;

export interface LogPayload {
  stack: LogStack;
  level: LogLevel;
  package: string;
  message: string;
}
