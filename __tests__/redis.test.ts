// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({ createClient: vi.fn() }));
vi.mock('redis', () => ({ createClient: mocks.createClient }));

describe('Redis connection', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
    vi.stubEnv('REDIS_URL', 'redis://localhost:6379');
    mocks.createClient.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it('times out a stalled connection, shares it between callers, and allows a later retry', async () => {
    const stalled = {
      isOpen: true,
      isReady: false,
      on: vi.fn(),
      connect: vi.fn(() => new Promise(() => {})),
      destroy: vi.fn(),
    };
    const ready = {
      isOpen: true,
      isReady: true,
      on: vi.fn(),
      connect: vi.fn().mockResolvedValue(undefined),
      destroy: vi.fn(),
    };
    mocks.createClient.mockReturnValueOnce(stalled).mockReturnValueOnce(ready);
    const { getRedisClient } = await import('@/lib/redis');
    const results = Promise.allSettled([getRedisClient(), getRedisClient()]);

    await vi.advanceTimersByTimeAsync(1500);
    const failures = await results;
    expect(failures.map((result) => result.status)).toEqual(['rejected', 'rejected']);
    expect(mocks.createClient).toHaveBeenCalledTimes(1);
    expect(stalled.destroy).toHaveBeenCalledOnce();
    expect(await getRedisClient()).toBe(ready);
    expect(mocks.createClient).toHaveBeenCalledTimes(2);
  });

  it('times out a stalled read and closes the connection', async () => {
    const client = {
      isOpen: true,
      isReady: true,
      on: vi.fn(),
      connect: vi.fn().mockResolvedValue(undefined),
      get: vi.fn(() => new Promise(() => {})),
      destroy: vi.fn(),
    };
    mocks.createClient.mockReturnValue(client);
    const { getRedisValue } = await import('@/lib/redis');
    const result = getRedisValue('top40:2025').catch((error: Error) => error);

    await vi.advanceTimersByTimeAsync(1500);
    expect((await result).message).toBe('Redis read timed out');
    expect(client.destroy).toHaveBeenCalledOnce();
  });

  it('returns data when Redis responds', async () => {
    const client = {
      isOpen: true,
      isReady: true,
      on: vi.fn(),
      connect: vi.fn().mockResolvedValue(undefined),
      get: vi.fn().mockResolvedValue('saved content'),
      destroy: vi.fn(),
    };
    mocks.createClient.mockReturnValue(client);
    const { getRedisValue } = await import('@/lib/redis');
    await expect(getRedisValue('top40:2025')).resolves.toBe('saved content');
    expect(client.destroy).not.toHaveBeenCalled();
  });
});
