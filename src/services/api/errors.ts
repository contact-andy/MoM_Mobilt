/** Normalised failure categories for every API call. */
export type ApiErrorKind = 'network' | 'timeout' | 'http' | 'parse' | 'contract' | 'aborted';

export interface ApiErrorInit {
  readonly kind: ApiErrorKind;
  readonly message: string;
  readonly status?: number;
  readonly code?: string;
  readonly details?: unknown;
  readonly retriable?: boolean;
}

/**
 * Single error type for the API boundary, so screens and services handle one shape
 * regardless of whether the failure came from HTTP, the network, a timeout or a
 * missing backend contract.
 */
export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code?: string;
  readonly details?: unknown;
  readonly retriable: boolean;

  constructor(init: ApiErrorInit) {
    super(init.message);
    this.name = 'ApiError';
    this.kind = init.kind;
    this.status = init.status;
    this.code = init.code;
    this.details = init.details;
    this.retriable = init.retriable ?? (init.kind === 'network' || init.kind === 'timeout');
  }

  /** Short, non-technical message for inline error states. */
  toUserMessage(): string {
    switch (this.kind) {
      case 'network':
        return 'No connection. Check your network and try again.';
      case 'timeout':
        return 'The server took too long to respond. Try again.';
      case 'aborted':
        return 'The request was cancelled.';
      case 'parse':
        return 'The server response could not be read.';
      case 'contract':
        return 'This data is not yet available from the backend.';
      case 'http':
        switch (this.status) {
          case 401:
            return 'Your session has expired. Sign in again.';
          case 403:
            return 'You do not have permission to view this data.';
          case 404:
            return 'The requested record was not found.';
          case 422:
            return 'The request could not be validated.';
          case 429:
            return 'Too many requests. Wait a moment and try again.';
          default:
            return this.status !== undefined && this.status >= 500
              ? 'The server is unavailable right now. Try again later.'
              : 'The request failed. Try again.';
        }
    }
  }

  /** Deterministic HTTP error mapping used by the client. */
  static fromResponse(status: number, body: string): ApiError {
    let code: string | undefined;
    let details: unknown = body;
    if (body) {
      try {
        const parsed = JSON.parse(body) as Record<string, unknown>;
        details = parsed;
        const rawCode = parsed.code ?? parsed.error;
        if (typeof rawCode === 'string') code = rawCode;
      } catch {
        // Non-JSON error bodies are kept as raw details.
      }
    }
    return new ApiError({
      kind: 'http',
      status,
      code,
      details,
      message: `Request failed with HTTP ${status}`,
      retriable: status >= 500 || status === 408 || status === 429,
    });
  }

  /** Raised when a feature asks for an endpoint that has no verified contract yet. */
  static contractMissing(resource: string): ApiError {
    return new ApiError({
      kind: 'contract',
      code: 'contract-missing',
      message: `No verified API contract for ${resource}.`,
    });
  }
}
