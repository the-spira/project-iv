// 原型用的积木库与形态档。注册期契约：writes 只能是 FAKE_EVENTS 里的 id。

export const FAKE_EVENTS = [
  'ExpenseRecorded',
  'PlanCommitted',
  'EnergyBudgetSet',
  'PinCompleted',
  'GapReported',
  'GeneUpdated',
  'SandboxRunArchived',
];

const LADDER = ['matrix', 'stack', 'line', 'voice', 'light'];

export const BLOCKS = [
  { id: 'finance.stream', reads: ['finance.snapshot'], writes: ['ExpenseRecorded'], weight: 3, collapse: LADDER, label: '现金流', tags: ['scene-1'] },
  { id: 'compare.matrix', reads: ['finance.snapshot', 'calendar.window'], writes: ['PlanCommitted'], weight: 3, collapse: LADDER, label: '对比矩阵', tags: ['scene-1'] },
  { id: 'time.timeline', reads: ['calendar.window'], writes: ['PlanCommitted'], weight: 3, collapse: LADDER, label: '时间轴' },
  { id: 'energy.slider', reads: ['energy.today'], writes: ['EnergyBudgetSet'], weight: 2, collapse: LADDER, label: '精力预算' },
  { id: 'prose.explain', reads: [], writes: [], weight: 1, collapse: LADDER, label: '说明', tags: ['prose'] },
  { id: 'pin.board', reads: ['pins.today'], writes: ['PinCompleted'], weight: 3, collapse: LADDER, label: '今日 Pin', anchor: true },
  { id: 'status.breath', reads: ['system.state'], writes: [], weight: 1, collapse: LADDER, label: '呼吸', anchor: true },
];

export const FORM_PROFILES = {
  desktop: { tier: 'Main', input: 'pointer', maxBlocks: 7, presentation: 'surface' },
  phone: { tier: 'Tiny', input: 'thumb', maxBlocks: 3, presentation: 'strip' },
  voice: { tier: 'Tiny', input: 'voice', maxBlocks: 1, presentation: 'voice-only' },
};

export const DEFAULT_GENES = {
  density: 'medium',
  primary_action: 'bottom',
  suppress_prose: 'false',
};
