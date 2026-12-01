import { test, expect } from 'bun:test';
import { BLOCKS, FAKE_EVENTS, FORM_PROFILES, DEFAULT_GENES } from './kit.js';

test('every block writes only registered events', () => {
  for (const b of BLOCKS) {
    for (const w of b.writes) expect(FAKE_EVENTS).toContain(w);
  }
});

test('every block declares a full collapse ladder', () => {
  const ladder = ['matrix', 'stack', 'line', 'voice', 'light'];
  for (const b of BLOCKS) expect(b.collapse).toEqual(ladder);
});

test('form profiles cover desktop, phone and voice', () => {
  expect(Object.keys(FORM_PROFILES)).toEqual(['desktop', 'phone', 'voice']);
  expect(FORM_PROFILES.phone.tier).toBe('Tiny');
  expect(FORM_PROFILES.voice.presentation).toBe('voice-only');
});

test('default genes only use known keys', () => {
  for (const k of Object.keys(DEFAULT_GENES)) {
    expect(['density', 'primary_action', 'suppress_prose', 'block_trust']).toContain(k);
  }
});
