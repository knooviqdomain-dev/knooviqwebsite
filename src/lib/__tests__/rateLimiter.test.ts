import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { RateLimiter } from '../rateLimiter';

describe('RateLimiter', () => {
  const action = 'test_newsletter';

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    sessionStorage.clear();
    RateLimiter.reset(action);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('allows attempts up to maxAttempts and blocks subsequent attempts', () => {
    const config = { maxAttempts: 2, windowMs: 60_000 };

    expect(RateLimiter.checkRateLimit(action, config)).toEqual({ allowed: true });
    expect(RateLimiter.checkRateLimit(action, config)).toEqual({ allowed: true });

    const blocked = RateLimiter.checkRateLimit(action, config);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remainingWaitSec).toBe(60);
  });

  it('allows attempts again after the time window expires', () => {
    const config = { maxAttempts: 1, windowMs: 30_000 };

    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(true);
    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(false);

    vi.advanceTimersByTime(30_001);
    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(true);
  });

  it('resets stored attempts for an action', () => {
    const config = { maxAttempts: 1, windowMs: 60_000 };

    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(true);
    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(false);

    RateLimiter.reset(action);
    expect(RateLimiter.checkRateLimit(action, config).allowed).toBe(true);
  });

  it('gracefully allows when sessionStorage contains corrupted JSON', () => {
    sessionStorage.setItem(`knooviq_ratelimit_${action}`, '{invalid-json');
    expect(RateLimiter.checkRateLimit(action)).toEqual({ allowed: true });
  });
});
