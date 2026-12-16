// Small date helpers. Dates are stored as "YYYY-MM-DD" strings, times as "HH:MM".
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (n: number) => String(n).padStart(2, '0');

export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const fromISO = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const todayISO = () => toISO(new Date());

export const nowMinutes = () => {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
};

export const addDays = (iso: string, n: number) => {
  const d = fromISO(iso);
  d.setDate(d.getDate() + n);
  return toISO(d);
};

export const daysBetween = (a: string, b: string) =>
  Math.round((fromISO(b).getTime() - fromISO(a).getTime()) / 86400000);

export const weekday = (iso: string) => WEEKDAYS[fromISO(iso).getDay()];
export const dayNumber = (iso: string) => String(fromISO(iso).getDate());
export const monthShort = (iso: string) => MONTHS[fromISO(iso).getMonth()];
export const shortDate = (iso: string) => `${weekday(iso)} ${dayNumber(iso)} ${monthShort(iso)}`;
export const monthYear = (iso: string) => `${monthShort(iso)} ${fromISO(iso).getFullYear()}`;

/** "Today", "Tomorrow", "Yesterday" or "Fri 27 Nov" */
export const dayLabel = (iso: string, today: string = todayISO()) => {
  if (iso === today) return 'Today';
  if (iso === addDays(today, 1)) return 'Tomorrow';
  if (iso === addDays(today, -1)) return 'Yesterday';
  return shortDate(iso);
};

export const minutesToTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
export const timeToMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

/** Accepts YYYY-MM-DD or DD/MM/YYYY. Returns an ISO date, or null if it is not a real date. */
export const parseUserDate = (text: string): string | null => {
  const t = text.trim();
  let y: number, m: number, d: number;
  let match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(t);
  if (match) {
    y = Number(match[1]);
    m = Number(match[2]);
    d = Number(match[3]);
  } else {
    match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(t);
    if (!match) return null;
    d = Number(match[1]);
    m = Number(match[2]);
    y = Number(match[3]);
  }
  const date = new Date(y, m - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  return toISO(date);
};

export const plural = (n: number, one: string, many: string = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** 3 -> "3 h", 3.5 -> "3.5 h" */
export const hoursLabel = (minutes: number) => {
  const h = Math.round((minutes / 60) * 2) / 2;
  return `${h}\u00A0h`;
};

/** "today", "tomorrow", "yesterday" or "Fri 27 Nov" (for use inside a sentence) */
export const relDay = (iso: string, today: string = todayISO()) => {
  if (iso === today) return 'today';
  if (iso === addDays(today, 1)) return 'tomorrow';
  if (iso === addDays(today, -1)) return 'yesterday';
  return shortDate(iso);
};
