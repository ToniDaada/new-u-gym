/**
 * Deterministic placeholder workout history (minutes per day) until the
 * attendance API exists. Keys are local `YYYY-MM-DD` dates.
 */
export type ActivityMap = Record<string, number>;

export function dateKey(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateActivity(end: Date, days = 400): ActivityMap {
  const rand = mulberry32(20261221);
  const map: ActivityMap = {};
  let momentum = 0.5; // streaky: good weeks beget good weeks
  for (let i = days; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    const dow = d.getDay(); // 0 Sun
    if (dow === 1) momentum = 0.25 + rand() * 0.6; // new week, new mood
    const base = dow === 0 ? 0.12 : dow === 6 ? 0.4 : 0.55;
    if (rand() < base * momentum * 1.5) {
      map[dateKey(d)] = Math.round(25 + rand() * 90);
    }
  }
  return map;
}

/** GitHub-like 0-4 intensity from minutes worked out. */
export function levelFor(minutes: number) {
  if (minutes <= 0) return 0;
  if (minutes < 40) return 1;
  if (minutes < 65) return 2;
  if (minutes < 90) return 3;
  return 4;
}
