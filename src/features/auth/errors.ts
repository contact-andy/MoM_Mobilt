import type { AuthErrorCode } from './types';

/**
 * Authentication failure with a safe, non-technical message.
 *
 * Never carries credentials, tokens or authorization headers.
 */
export class AuthError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode, message?: string) {
    super(message ?? code);
    this.name = 'AuthError';
    this.code = code;
  }

  toUserMessage(): string {
    switch (this.code) {
      case 'invalid-credentials':
        return 'The username or password is incorrect.';
      case 'unavailable':
        return 'Sign-in is not available yet. Contact your Ministry administrator.';
      case 'network':
        return 'No connection. Check your network and try again.';
      case 'session-expired':
        return 'Your session has expired. Sign in again.';
      case 'mock-disabled':
        return 'Development sign-in is disabled in this build.';
    }
  }
}
