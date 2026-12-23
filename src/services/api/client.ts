import { ApiError } from './errors';
import { buildQueryString } from './query';
import type { ApiClient, ApiClientConfig, ApiResponse, RequestOptions } from './types';

export const DEFAULT_TIMEOUT_MS = 15_000;

function joinUrl(baseUrl: string, path: string): string {
  const base = baseUrl.replace(/\/+$/, '');
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${base}${suffix}`;
}

/**
 * Creates the HTTP client used by every API service.
 *
 * Responsibilities:
 * - one base URL and path-joining rule;
 * - JSON request/response handling;
 * - bearer-token injection through an injectable provider (Phase 10);
 * - a per-request timeout via `AbortController`;
 * - normalised `ApiError` failures for HTTP, network, timeout, abort and parse errors.
 */
export function createApiClient(config: ApiClientConfig): ApiClient {
  const {
    baseUrl,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    getAuthToken,
    onUnauthorized,
    onForbidden,
    fetchImpl,
  } = config;

  /**
   * Auth callbacks are notifications only: a failure inside them must never hide or
   * replace the original HTTP error.
   */
  const notify = (callback?: () => void) => {
    try {
      callback?.();
    } catch {
      // Deliberately ignored: the request error below is the meaningful failure.
    }
  };

  return {
    baseUrl,
    timeoutMs,
    async request<T>(path: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
      const http = fetchImpl ?? globalThis.fetch;
      if (typeof http !== 'function') {
        throw new ApiError({
          kind: 'network',
          message: 'No fetch implementation is available in this runtime.',
        });
      }

      const url = `${joinUrl(baseUrl, path)}${buildQueryString(options.query)}`;
      const controller = new AbortController();
      const effectiveTimeout = options.timeoutMs ?? timeoutMs;
      let timedOut = false;

      const timer = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, effectiveTimeout);

      const onExternalAbort = () => controller.abort();
      options.signal?.addEventListener?.('abort', onExternalAbort);

      try {
        const token = (await getAuthToken?.()) ?? null;
        const headers: Record<string, string> = {
          Accept: 'application/json',
          ...options.headers,
        };
        if (options.body !== undefined) headers['Content-Type'] = 'application/json';
        if (token) headers.Authorization = `Bearer ${token}`;

        const response = await http(url, {
          method: options.method ?? 'GET',
          headers,
          ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
          signal: controller.signal,
        });

        if (!response.ok) {
          const body = await response.text().catch(() => '');
          if (response.status === 401) notify(onUnauthorized);
          if (response.status === 403) notify(onForbidden);
          throw ApiError.fromResponse(response.status, body);
        }

        if (response.status === 204) {
          return { data: undefined as T, status: 204 };
        }

        const text = await response.text();
        if (!text) {
          return { data: undefined as T, status: response.status };
        }

        try {
          return { data: JSON.parse(text) as T, status: response.status };
        } catch {
          throw new ApiError({
            kind: 'parse',
            status: response.status,
            message: 'The server returned a response that is not valid JSON.',
          });
        }
      } catch (error) {
        if (error instanceof ApiError) throw error;
        if (timedOut) {
          throw new ApiError({
            kind: 'timeout',
            message: `Request timed out after ${effectiveTimeout} ms.`,
          });
        }
        if (options.signal?.aborted) {
          throw new ApiError({ kind: 'aborted', message: 'The request was cancelled.' });
        }
        throw new ApiError({
          kind: 'network',
          message: error instanceof Error ? error.message : 'Network request failed.',
        });
      } finally {
        clearTimeout(timer);
        options.signal?.removeEventListener?.('abort', onExternalAbort);
      }
    },
  };
}
