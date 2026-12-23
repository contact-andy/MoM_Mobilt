import { createApiClient } from '../client';
import { ApiError } from '../errors';

function makeResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => (body === undefined ? '' : JSON.stringify(body)),
  } as unknown as Response;
}

describe('api client', () => {
  it('joins the base URL, path and query parameters', async () => {
    const fetchImpl = jest.fn(async () => makeResponse({ ok: true }));
    const client = createApiClient({ baseUrl: 'https://api.test/v1/', fetchImpl });

    await client.request('/licences', {
      query: { region: ['Oromia', 'Afar'], page: 1, search: '', status: undefined },
    });

    expect(fetchImpl).toHaveBeenCalledWith(
      'https://api.test/v1/licences?region=Oromia&region=Afar&page=1',
      expect.objectContaining({ method: 'GET' }),
    );
  });

  it('injects the bearer token from the provider and JSON headers', async () => {
    const fetchImpl = jest.fn(async () => makeResponse({ id: 1 }));
    const client = createApiClient({
      baseUrl: 'https://api.test',
      fetchImpl,
      getAuthToken: async () => 'token-123',
    });

    const result = await client.request<{ id: number }>('/me', {
      method: 'POST',
      body: { note: 'hello' },
    });

    expect(result).toEqual({ data: { id: 1 }, status: 200 });
    const calls = fetchImpl.mock.calls as unknown as [string, RequestInit][];
    const init = calls[0]?.[1] as RequestInit;
    expect(init.headers).toMatchObject({
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: 'Bearer token-123',
    });
    expect(init.body).toBe(JSON.stringify({ note: 'hello' }));
  });

  it('omits the Authorization header when no token is available', async () => {
    const fetchImpl = jest.fn(async () => makeResponse({}));
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });
    await client.request('/public');
    const calls = fetchImpl.mock.calls as unknown as [string, RequestInit][];
    const init = calls[0]?.[1] as RequestInit;
    expect((init.headers as Record<string, string>).Authorization).toBeUndefined();
  });

  it('returns undefined data for 204 responses', async () => {
    const fetchImpl = jest.fn(
      async () => ({ ok: true, status: 204, text: async () => '' }) as unknown as Response,
    );
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });
    await expect(client.request('/empty')).resolves.toEqual({ data: undefined, status: 204 });
  });

  it('maps HTTP failures to a normalised ApiError', async () => {
    const fetchImpl = jest.fn(async () => makeResponse({ code: 'forbidden' }, 403));
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });

    const error = (await client.request('/secure').catch((e: unknown) => e)) as ApiError;
    expect(error).toBeInstanceOf(ApiError);
    expect(error.kind).toBe('http');
    expect(error.status).toBe(403);
    expect(error.code).toBe('forbidden');
    expect(error.retriable).toBe(false);
    expect(error.toUserMessage()).toMatch(/permission/);
  });

  it('notifies auth handlers for 401 and 403 only', async () => {
    const onUnauthorized = jest.fn();
    const onForbidden = jest.fn();

    const unauthorizedClient = createApiClient({
      baseUrl: 'https://api.test',
      fetchImpl: async () => makeResponse({}, 401),
      onUnauthorized,
      onForbidden,
    });
    await expect(unauthorizedClient.request('/me')).rejects.toMatchObject({ status: 401 });
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(onForbidden).not.toHaveBeenCalled();

    const forbiddenClient = createApiClient({
      baseUrl: 'https://api.test',
      fetchImpl: async () => makeResponse({}, 403),
      onUnauthorized,
      onForbidden,
    });
    await expect(forbiddenClient.request('/users')).rejects.toMatchObject({ status: 403 });
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(onForbidden).toHaveBeenCalledTimes(1);

    const failingClient = createApiClient({
      baseUrl: 'https://api.test',
      fetchImpl: async () => makeResponse({}, 500),
      onUnauthorized,
      onForbidden,
    });
    await expect(failingClient.request('/down')).rejects.toMatchObject({ status: 500 });
    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect(onForbidden).toHaveBeenCalledTimes(1);
  });

  it('never lets a failing auth handler replace the HTTP error', async () => {
    const client = createApiClient({
      baseUrl: 'https://api.test',
      fetchImpl: async () => makeResponse({}, 401),
      onUnauthorized: () => {
        throw new Error('handler failed');
      },
    });
    await expect(client.request('/me')).rejects.toMatchObject({ kind: 'http', status: 401 });
  });

  it('marks 5xx failures as retriable', async () => {
    const fetchImpl = jest.fn(async () => makeResponse({}, 503));
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });
    const error = (await client.request('/down').catch((e: unknown) => e)) as ApiError;
    expect(error.status).toBe(503);
    expect(error.retriable).toBe(true);
  });

  it('maps network failures to a network ApiError', async () => {
    const fetchImpl = jest.fn(async () => {
      throw new TypeError('Network request failed');
    });
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });
    const error = (await client.request('/down').catch((e: unknown) => e)) as ApiError;
    expect(error.kind).toBe('network');
    expect(error.toUserMessage()).toMatch(/No connection/);
  });

  it('maps invalid JSON to a parse error', async () => {
    const fetchImpl = jest.fn(
      async () => ({ ok: true, status: 200, text: async () => 'not-json' }) as unknown as Response,
    );
    const client = createApiClient({ baseUrl: 'https://api.test', fetchImpl });
    const error = (await client.request('/bad').catch((e: unknown) => e)) as ApiError;
    expect(error.kind).toBe('parse');
  });

  it('aborts slow requests and reports a timeout', async () => {
    jest.useFakeTimers();
    try {
      const fetchImpl = jest.fn(
        (_url: string, init?: RequestInit) =>
          new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener('abort', () => reject(new Error('aborted')));
          }),
      );
      const client = createApiClient({
        baseUrl: 'https://api.test',
        fetchImpl: fetchImpl as unknown as typeof fetch,
      });

      const promise = client.request('/slow', { timeoutMs: 1_000 });
      const expectation = expect(promise).rejects.toMatchObject({
        kind: 'timeout',
        message: expect.stringContaining('1000'),
      });
      await jest.advanceTimersByTimeAsync(1_000);
      await expectation;
    } finally {
      jest.useRealTimers();
    }
  });
});
