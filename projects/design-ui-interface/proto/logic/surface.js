// 意图 → 积木选取，以及交互基因的预过滤。纯函数，不修改入参。
import { DEFAULT_GENES } from './kit.js';

const INTENT_RULES = [
  { re: /存.*钱|财务|预算|存下/, ids: ['finance.stream', 'compare.matrix'] },
  { re: /时间|安排|这个月|本月|下个月|周末/, ids: ['time.timeline'] },
  { re: /熬|累|精力|体力/, ids: ['energy.slider'] },
];

export function prefilter(blocks, genes) {
  const g = { ...DEFAULT_GENES, ...(genes || {}) };
  if (g.suppress_prose !== 'true') return blocks.slice();
  return blocks.filter((b) => !(b.tags || []).includes('prose'));
}

export function selectBlocks(intent, blocks) {
  const known = new Set(blocks.map((b) => b.id));
  const ids = [];
  for (const rule of INTENT_RULES) {
    if (rule.re.test(intent)) {
      for (const id of rule.ids) if (known.has(id) && !ids.includes(id)) ids.push(id);
    }
  }
  if (ids.length === 0) {
    return { selected: [], gap: { reason: '当前积木库里没有能接住这个意图的积木' } };
  }
  if (known.has('prose.explain') && !ids.includes('prose.explain')) ids.push('prose.explain');
  const selected = ids.map((id) => blocks.find((b) => b.id === id));
  return { selected, gap: null };
}

export function beginSurface({ intent, genes, profile, blocks }) {
  const pool = prefilter(blocks, genes);
  const { selected, gap } = selectBlocks(intent, pool);
  return {
    id: crypto.randomUUID(),
    intent,
    profile,
    blocks: selected,
    gap,
    trial: null,
  };
}

export function recordGene(genes, { key, value, origin }) {
  if (!(key in DEFAULT_GENES)) return { genes, origin: {} };
  return { genes: { ...genes, [key]: value }, origin: { [key]: origin } };
}

const PRESENTATION = {
  surface: 'matrix',
  strip: 'stack',
  'voice-only': 'voice',
};

export function collapse(surface) {
  const presentation = PRESENTATION[surface.profile.presentation];
  const ranked = surface.blocks
    .map((b, i) => ({ b, i }))
    .sort((x, y) => (y.b.weight - x.b.weight) || (x.i - y.i));
  const kept = ranked.slice(0, surface.profile.maxBlocks);
  const dropped = ranked.slice(surface.profile.maxBlocks).map((x) => x.b.id);
  return {
    blocks: kept.map((x, slot) => ({ blockId: x.b.id, presentation, slot })),
    dropped,
  };
}

export function startTrial(surface, patch) {
  return { ...surface, trial: { ...(surface.trial || {}), ...patch } };
}

export function commitTrial(surface) {
  const touched = new Set(Object.keys(surface.trial || {}));
  const events = [];
  for (const b of surface.blocks) {
    if (!touched.has(b.id)) continue;
    for (const w of b.writes) if (!events.includes(w)) events.push(w);
  }
  return { surface: { ...surface, trial: null }, events };
}

export function dropTrial(surface) {
  return { ...surface, trial: null };
}
