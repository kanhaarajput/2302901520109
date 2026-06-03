import {
  ALLOWED_LEVELS,
  ALLOWED_STACKS,
  BACKEND_PACKAGES,
  FRONTEND_PACKAGES,
} from './constants';
import { LOG_API_URL, AUTH_TOKEN } from './config';
import { LogLevel, LogPackage, LogStack, LogPayload } from './types';

/**
 * Custom error class for logging validation failures.
 */
export class LoggingValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoggingValidationError';
  }
}

/**
 * Validates the inputs for the logging function.
 * @param stack - The stack environment ('backend' or 'frontend').
 * @param level - The severity level of the log.
 * @param packageName - The name of the package generating the log.
 * @param message - The log message.
 * @throws {LoggingValidationError} If any input is invalid.
 */
function validateInputs<T extends LogStack>(
  stack: T,
  level: LogLevel,
  packageName: string,
  message: string
): void {
  if (!ALLOWED_STACKS.has(stack)) {
    throw new LoggingValidationError(
      `Invalid stack: '${stack}'. Allowed values are: ${Array.from(ALLOWED_STACKS).join(', ')}`
    );
  }

  if (!ALLOWED_LEVELS.has(level)) {
    throw new LoggingValidationError(
      `Invalid level: '${level}'. Allowed values are: ${Array.from(ALLOWED_LEVELS).join(', ')}`
    );
  }

  if (!message || typeof message !== 'string' || message.trim() === '') {
    throw new LoggingValidationError('Message must be a non-empty string.');
  }

  if (stack === 'backend' && !BACKEND_PACKAGES.has(packageName)) {
    throw new LoggingValidationError(
      `Invalid package for backend stack: '${packageName}'. Allowed values are: ${Array.from(
        BACKEND_PACKAGES
      ).join(', ')}`
    );
  }

  if (stack === 'frontend' && !FRONTEND_PACKAGES.has(packageName)) {
    throw new LoggingValidationError(
      `Invalid package for frontend stack: '${packageName}'. Allowed values are: ${Array.from(
        FRONTEND_PACKAGES
      ).join(', ')}`
    );
  }
}

/**
 * Sends a log message to the centralized logging service.
 *
 * @param stack - The stack environment ('backend' or 'frontend').
 * @param level - The severity level of the log.
 * @param packageName - The specific package or module generating the log.
 * @param message - The descriptive log message.
 * @returns A promise that resolves with the API response text when the log is successfully sent.
 * @throws {LoggingValidationError} If input validation fails.
 * @throws {Error} If the network request fails or the server returns an error.
 *
 * @example
 * // Backend usage
 * await Log("backend", "info", "service", "User created successfully");
 *
 * @example
 * // Frontend usage
 * await Log("frontend", "error", "api", "Request failed");
 */
export async function Log<T extends LogStack>(
  stack: T,
  level: LogLevel,
  packageName: LogPackage<T>,
  message: string
): Promise<string> {
  // Validate inputs to ensure they meet the criteria
  validateInputs(stack, level, packageName as string, message);

  const payload: LogPayload = {
    stack,
    level,
    package: packageName as string,
    message,
  };

  try {
    const response = await fetch(LOG_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AUTH_TOKEN}`,
      },
      body: JSON.stringify(payload),
    });

    const responseText = await response.text();

    if (!response.ok) {
      throw new Error(`Logging service responded with status ${response.status}: ${responseText}`);
    }

    // Return the successful response from the logging API as per requirements
    return responseText;
  } catch (error) {
    // We catch and re-throw network or validation errors
    if (error instanceof Error && error.name !== 'LoggingValidationError') {
      console.error('Failed to send log to external service:', error.message);
    }
    throw error;
  }
}
