/**
 * Transport-level types shared by the API client and endpoint services.
 *
 * These describe the HTTP mechanics only. Domain models stay in their feature
 * modules (`src/features/<feature>/types.ts`) so the API layer never invents a
 * backend response shape.
 */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/** A single query parameter value. `undefined`, `null` and `''` are omitted. */
export type QueryValue = string | number | boolean | null | undefined;

/** Query parameters; arrays are encoded as repeated keys. */
export type QueryParams = Record<string, QueryValue | readonly QueryValue[]>;

export interface RequestOptions {
  readonly method?: HttpMethod;
  readonly query?: QueryParams;
  readonly body?: unknown;
  readonly headers?: Readonly<Record<string, string>>;
  /** Caller cancellation, e.g. when a screen unmounts. */
  readonly signal?: AbortSignal;
  /** Overrides the client's default timeout for this request. */
  readonly timeoutMs?: number;
}

export interface ApiResponse<T> {
  readonly data: T;
  readonly status: number;
}

/**
 * Supplies the bearer token for requests. Phase 10 wires this to secure session
 * storage; until then it resolves to `null` and no Authorization header is sent.
 */
export type TokenProvider = () => string | null | Promise<string | null>;

export interface ApiClientConfig {
  readonly baseUrl: string;
  /** Default request timeout in milliseconds. */
  readonly timeoutMs?: number;
  readonly getAuthToken?: TokenProvider;
  /**
   * Called when the backend answers 401. The session layer clears the expired session;
   * it must not retry the request (loop protection lives in the caller).
   */
  readonly onUnauthorized?: () => void;
  /**
   * Called when the backend answers 403. The session stays valid; the caller shows an
   * access-denied state.
   */
  readonly onForbidden?: () => void;
  /** Injectable fetch for tests and non-standard runtimes. */
  readonly fetchImpl?: typeof fetch;
}

export interface ApiClient {
  readonly baseUrl: string;
  readonly timeoutMs: number;
  request<T>(path: string, options?: RequestOptions): Promise<ApiResponse<T>>;
}

export interface PaginationParams {
  readonly page?: number;
  readonly pageSize?: number;
}

export interface Paginated<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
  readonly totalPages: number;
  readonly hasNextPage: boolean;
  readonly hasPreviousPage: boolean;
}
