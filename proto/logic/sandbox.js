// 沙盒逃生舱的三道闸门。先命中先返回，避免它膨胀成默认路径。

export const SANDBOX_MIN_REPEAT = 3;

export function shouldOfferSandbox({ intent, profile, history }) {
  if (profile.tier !== 'Main') {
    return { allowed: false, reason: '这个需要更多屏幕，回桌面继续' };
  }
  const seen = (history || []).filter((h) => h === intent).length;
  if (seen < SANDBOX_MIN_REPEAT) {
    return { allowed: false, reason: '这类需求第一次见，先用现有积木凑合' };
  }
  return { allowed: true, reason: '可以在隔离画布里现场做一个' };
}
