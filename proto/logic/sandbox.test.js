import { test, expect } from 'bun:test';
import { FORM_PROFILES } from './kit.js';
import { shouldOfferSandbox, SANDBOX_MIN_REPEAT } from './sandbox.js';

test('tiny never opens a sandbox', () => {
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.phone, history: ['x', 'x', 'x'] });
  expect(r.allowed).toBe(false);
  expect(r.reason).toContain('桌面');
});

test('a one-off curiosity does not open a sandbox', () => {
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.desktop, history: ['x'] });
  expect(r.allowed).toBe(false);
  expect(r.reason).toContain('第一次');
});

test('the same intent repeated reaches the repeat threshold', () => {
  const history = Array(SANDBOX_MIN_REPEAT).fill('x');
  const r = shouldOfferSandbox({ intent: 'x', profile: FORM_PROFILES.desktop, history });
  expect(r.allowed).toBe(true);
});
