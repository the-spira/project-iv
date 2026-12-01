import { test, expect } from 'bun:test';
import { BLOCKS, DEFAULT_GENES, FORM_PROFILES } from './kit.js';
import { prefilter, selectBlocks, beginSurface, recordGene } from './surface.js';

test('suppress_prose removes prose blocks on the first frame', () => {
  const out = prefilter(BLOCKS, { ...DEFAULT_GENES, suppress_prose: 'true' });
  expect(out.map(b => b.id)).not.toContain('prose.explain');
});

test('unknown gene keys are ignored and input is not mutated', () => {
  const genes = { ...DEFAULT_GENES, nonsense: 'x' };
  const snapshot = JSON.stringify(genes);
  const out = prefilter(BLOCKS, genes);
  expect(out.length).toBe(BLOCKS.length);
  expect(JSON.stringify(genes)).toBe(snapshot);
});

test('empty gene value falls back to default without touching user data', () => {
  const out = prefilter(BLOCKS, { ...DEFAULT_GENES, density: '' });
  expect(out.length).toBe(BLOCKS.length);
});

test('intent that matches no block yields a gap, never an empty surface', () => {
  const { selected, gap } = selectBlocks('帮我把客厅的灯调暗', BLOCKS);
  expect(selected.length).toBe(0);
  expect(gap.reason).toContain('积木库');
  const s = beginSurface({ intent: '帮我把客厅的灯调暗', genes: DEFAULT_GENES, profile: FORM_PROFILES.desktop, blocks: BLOCKS });
  expect(s.gap).not.toBeNull();
});

test('scene-1 intent selects finance, time and energy blocks', () => {
  const { selected } = selectBlocks('这个月想多存点钱，但不想熬垮', BLOCKS);
  const ids = selected.map(b => b.id);
  expect(ids).toContain('finance.stream');
  expect(ids).toContain('time.timeline');
  expect(ids).toContain('energy.slider');
});

test('recording a gene keeps its origin and rejects unknown keys', () => {
  const r = recordGene(DEFAULT_GENES, { key: 'suppress_prose', value: 'true', origin: 'dismissed-explain-block' });
  expect(r.genes.suppress_prose).toBe('true');
  expect(r.origin.suppress_prose).toBe('dismissed-explain-block');
  const bad = recordGene(DEFAULT_GENES, { key: 'nonsense', value: 'x', origin: 'x' });
  expect(bad.genes).toEqual(DEFAULT_GENES);
  expect(bad.origin).toEqual({});
});
