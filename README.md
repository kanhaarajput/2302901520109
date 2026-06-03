# Logging Middleware

A complete, production-grade logging middleware package in TypeScript.

## Installation

```bash
npm install
npm run build
```

## Setup & Configuration

This package uses environment variables for authorization. By default, it looks for `LOG_AUTH_TOKEN` in the environment.

```env
LOG_AUTH_TOKEN="your_secure_token"
```

## Usage

Import the `Log` function and call it asynchronously. It returns a Promise that resolves to the API response text.

### Examples

#### Backend
```typescript
import { Log } from 'logging_middleware';

async function performBackendAction() {
  try {
    const response = await Log("backend", "info", "service", "User created successfully");
    console.log("Log sent:", response);
  } catch (error) {
    console.error("Failed to log:", error);
  }
}
```

#### Frontend
```typescript
import { Log } from 'logging_middleware';

async function performFrontendAction() {
  try {
    const response = await Log("frontend", "error", "api", "Request failed");
    console.log("Log sent:", response);
  } catch (error) {
    console.error("Failed to log:", error);
  }
}
```

## Error Handling

If validation fails (invalid stack, level, or package), a `LoggingValidationError` is thrown.
If the API fails to process the request (non-2xx response code) or network fails, a standard `Error` is thrown containing the response status and text.
