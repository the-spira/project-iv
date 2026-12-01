import { test, expect } from 'bun:test';
import { BLOCKS, DEFAULT_GENES, FORM_PROFILES } from './kit.js';
import { prefilter, selectBlocks, beginSurface, recordGene, collapse, startTrial, commitTrial, dropTrial } from './surface.js';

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

const SCENE1 = '这个月想多存点钱，但不想熬垮';
const mk = (profile) => beginSurface({ intent: SCENE1, genes: DEFAULT_GENES, profile, blocks: BLOCKS });

test('desktop collapses every selected block to matrix', () => {
  const { blocks, dropped } = collapse(mk(FORM_PROFILES.desktop));
  expect(dropped).toEqual([]);
  expect(blocks.every(b => b.presentation === 'matrix')).toBe(true);
});

test('phone collapses to stack and respects maxBlocks', () => {
  const { blocks, dropped } = collapse(mk(FORM_PROFILES.phone));
  expect(blocks.length).toBeLessThanOrEqual(FORM_PROFILES.phone.maxBlocks);
  expect(blocks.every(b => b.presentation === 'stack')).toBe(true);
  expect(dropped.length).toBeGreaterThan(0);
});

test('voice collapses to a single voice block', () => {
  const { blocks } = collapse(mk(FORM_PROFILES.voice));
  expect(blocks.length).toBe(1);
  expect(blocks[0].presentation).toBe('voice');
});

test('trial never produces events, commit produces the block writes', () => {
  let s = mk(FORM_PROFILES.desktop);
  s = startTrial(s, { 'energy.slider': { budget: 6 } });
  expect(s.trial['energy.slider'].budget).toBe(6);
  const committed = commitTrial(s);
  expect(committed.surface.trial).toBeNull();
  expect(committed.events).toEqual(expect.arrayContaining(['EnergyBudgetSet']));
});

test('dropping a trial rebuilds from intent without throwing', () => {
  let s = mk(FORM_PROFILES.desktop);
  s = startTrial(s, { 'energy.slider': { budget: 3 } });
  const rebuilt = dropTrial(s);
  expect(rebuilt.trial).toBeNull();
  expect(rebuilt.intent).toBe(SCENE1);
});

test('beginning a second surface replaces the first, never stacks', () => {
  let s = mk(FORM_PROFILES.desktop);
  s = startTrial(s, { 'energy.slider': { budget: 3 } });
  const next = mk(FORM_PROFILES.desktop);
  expect(next.trial).toBeNull();
  expect(next.id).not.toBe(s.id);
});
