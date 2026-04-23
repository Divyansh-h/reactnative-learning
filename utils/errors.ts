/**
 * Typed error hierarchy for LifeFlow.
 * All custom errors extend AppError for consistent handling.
 */

export class AppError extends Error {
  code: string;
  severity: 'info' | 'warning' | 'error' | 'fatal';
  isRetryable: boolean;
  timestamp: number;

  constructor(
    message: string,
    code: string = 'UNKNOWN',
    severity: 'info' | 'warning' | 'error' | 'fatal' = 'error',
    isRetryable: boolean = false
  ) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.severity = severity;
    this.isRetryable = isRetryable;
    this.timestamp = Date.now();
  }
}

export class NetworkError extends AppError {
  constructor(message: string = 'Network request failed. Please check your connection.') {
    super(message, 'NETWORK_ERROR', 'warning', true);
    this.name = 'NetworkError';
  }
}

export class AuthError extends AppError {
  shouldLogout: boolean;

  constructor(
    message: string = 'Authentication failed.',
    code: string = 'AUTH_ERROR',
    shouldLogout: boolean = false
  ) {
    super(message, code, 'error', false);
    this.name = 'AuthError';
    this.shouldLogout = shouldLogout;
  }
}

export class ValidationError extends AppError {
  fieldErrors: Record<string, string>;

  constructor(
    message: string = 'Validation failed.',
    fieldErrors: Record<string, string> = {}
  ) {
    super(message, 'VALIDATION_ERROR', 'warning', false);
    this.name = 'ValidationError';
    this.fieldErrors = fieldErrors;
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found.`, 'NOT_FOUND', 'warning', false);
    this.name = 'NotFoundError';
  }
}

export class PermissionError extends AppError {
  constructor(message: string = 'You do not have permission to perform this action.') {
    super(message, 'PERMISSION_DENIED', 'error', false);
    this.name = 'PermissionError';
  }
}

export class FirestoreError extends AppError {
  originalCode: string;

  constructor(firebaseError: any) {
    const mapped = FirestoreError.mapCode(firebaseError?.code);
    super(mapped.message, mapped.code, mapped.severity, mapped.isRetryable);
    this.name = 'FirestoreError';
    this.originalCode = firebaseError?.code || 'unknown';
  }

  private static mapCode(code: string): {
    message: string;
    code: string;
    severity: 'info' | 'warning' | 'error' | 'fatal';
    isRetryable: boolean;
  } {
    switch (code) {
      case 'permission-denied':
        return { message: 'Access denied. Please sign in again.', code: 'PERMISSION_DENIED', severity: 'error', isRetryable: false };
      case 'not-found':
        return { message: 'The requested data was not found.', code: 'NOT_FOUND', severity: 'warning', isRetryable: false };
      case 'already-exists':
        return { message: 'This item already exists.', code: 'ALREADY_EXISTS', severity: 'warning', isRetryable: false };
      case 'resource-exhausted':
        return { message: 'Too many requests. Please wait a moment.', code: 'RATE_LIMITED', severity: 'warning', isRetryable: true };
      case 'unavailable':
        return { message: 'Service temporarily unavailable. Retrying...', code: 'UNAVAILABLE', severity: 'warning', isRetryable: true };
      case 'deadline-exceeded':
        return { message: 'Request timed out. Please try again.', code: 'TIMEOUT', severity: 'warning', isRetryable: true };
      case 'cancelled':
        return { message: 'Operation was cancelled.', code: 'CANCELLED', severity: 'info', isRetryable: true };
      case 'data-loss':
        return { message: 'Critical data loss detected. Please contact support.', code: 'DATA_LOSS', severity: 'fatal', isRetryable: false };
      case 'unauthenticated':
        return { message: 'Session expired. Please sign in again.', code: 'UNAUTHENTICATED', severity: 'error', isRetryable: false };
      default:
        return { message: 'An unexpected error occurred.', code: 'UNKNOWN', severity: 'error', isRetryable: true };
    }
  }
}
