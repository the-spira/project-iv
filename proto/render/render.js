// Surface → HTML 字符串。渲染是纯函数，方便用 bun test 钉住。
import { collapse } from '../logic/surface.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const DEFAULT_PINS = [
  { id: 'pin-1', label: '把上个月账单对完', done: false },
  { id: 'pin-2', label: '给阳台的绿萝换盆', done: true },
];

function renderAnchor(pins, yesterday) {
  const pinItems = pins.map(
    (p) => `<li class="pin" data-pin="${p.id}" data-done="${p.done}"><span class="tick">${p.done ? '✓' : '○'}</span>${esc(p.label)}</li>`,
  ).join('');
  const yesterdayLine = yesterday
    ? '<p class="yesterday">昨天没做完：整理季度票据 <button class="dismiss" data-action="dismiss-yesterday">×</button></p>'
    : '';
  return `<section class="anchor">
  <ul class="pins">${pinItems}</ul>
  <input class="intent-input" type="text" placeholder="今天最重要的一件事" aria-label="意图">
  ${yesterdayLine}
</section>`;
}

function renderBlock(entry, byId, trial) {
  const block = byId.get(entry.blockId) || { label: entry.blockId };
  const isTrial = trial && entry.blockId in trial;
  const body =
    entry.blockId === 'energy.slider'
      ? `<input type="range" min="1" max="10" value="${isTrial ? trial[entry.blockId].budget : 5}" data-control="energy.slider">`
      : entry.blockId === 'prose.explain'
        ? '<p class="prose">这几块数据来自你的记账、日历和精力记录，系统只是把它们并排放好。</p>'
        : `<p class="value">—${' '}快照值${' '}—</p>`;
  const dismiss = entry.blockId === 'prose.explain' ? '<button class="dismiss" data-action="dismiss-prose">×</button>' : '';
  return `<article class="block" data-block="${entry.blockId}" data-presentation="${entry.presentation}" data-trial="${isTrial}">
  <h3>${esc(block.label || entry.blockId)}${dismiss}</h3>
  ${entry.presentation === 'voice' ? '' : body}
</article>`;
}

export function renderPage({ surface, genes, genePrompt, pins = DEFAULT_PINS, yesterday = true }) {
  if (!surface) return `<main data-density="${esc((genes || {}).density || 'medium')}">${renderAnchor(pins, yesterday)}</main>`;
  const layout = collapse(surface);
  const byId = new Map(surface.blocks.map((b) => [b.id, b]));
  const trial = surface.trial || null;
  const blocks = layout.blocks.map((e) => renderBlock(e, byId, trial)).join('');

  const body = surface.gap
    ? `<div class="gap"><p>${esc(surface.gap.reason)}</p><p class="hint">缺的是：能直接操作这类对象的能力。</p></div>`
    : layout.blocks
        .map((e) => (e.presentation === 'voice' ? `<p class="voice-line">${esc((byId.get(e.blockId) || {}).label || e.blockId)}：要不要按这个方案定下来？</p>` : ''))
        .join('') + `<div class="blocks">${blocks}</div>`;

  const trialBar = trial
    ? `<div class="trial-bar" data-trial="true"><span class="badge">试算</span><span class="note">还没提交，事件流里没有这一笔</span><button data-action="commit">确认</button></div>`
    : '';

  return `<main data-presentation="${surface.profile.presentation}" data-density="${esc(genes.density || 'medium')}">
${renderAnchor(pins, yesterday)}
<section class="surface" data-surface="${surface.id}">
  <header class="surface-head"><span class="intent">${esc(surface.intent)}</span><button class="gap-btn" data-action="not-enough">这不够用</button></header>
  ${body}
  ${trialBar}
  ${genePrompt ? `<p class="gene-prompt"><span>以后都这样？</span><button data-action="accept-gene">好</button><button data-action="decline-gene">不用</button></p>` : ''}
</section>
</main>`;
}
