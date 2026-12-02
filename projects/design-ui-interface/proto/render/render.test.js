import { test, expect } from 'bun:test';
import { BLOCKS, DEFAULT_GENES, FORM_PROFILES } from '../logic/kit.js';
import { beginSurface } from '../logic/surface.js';
import { renderPage } from './render.js';

const intent = '这个月想多存点钱，但不想熬垮';

test('anchor is always present, even with a gap surface', () => {
  const s = beginSurface({ intent: '帮我把客厅的灯调暗', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('class="anchor"');
  expect(html).toContain('这不够用');
});

test('suppressed prose does not appear in the rendered surface', () => {
  const genes = { ...DEFAULT_GENES, suppress_prose: 'true' };
  const s = beginSurface({ intent, genes, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes });
  expect(html).not.toContain('prose.explain');
});

test('voice profile renders no matrix blocks', () => {
  const s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.voice, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('data-presentation="voice"');
  expect(html).not.toContain('data-presentation="matrix"');
});

test('trial state is visibly marked with a single commit affordance', () => {
  let s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  s = { ...s, trial: { 'energy.slider': { budget: 6 } } };
  const html = renderPage({ surface: s, genes: DEFAULT_GENES });
  expect(html).toContain('试算');
  expect(html.match(/data-action="commit"/g).length).toBe(1);
});

test('custom pins are rendered in the anchor', () => {
  const s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({
    surface: s,
    genes: DEFAULT_GENES,
    pins: [{ id: 'pin-x', label: '自定义 Pin', done: true }],
  });
  expect(html).toContain('自定义 Pin');
  expect(html).toContain('data-done="true"');
});

test('dismissing yesterday removes that line', () => {
  const s = beginSurface({ intent, genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  const html = renderPage({ surface: s, genes: DEFAULT_GENES, yesterday: false });
  expect(html).not.toContain('dismiss-yesterday');
});
