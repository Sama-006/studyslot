// The plan maker for Task 1: it turns an exam date into daily study sessions.
// It is plain TypeScript with no screens in it, so it is easy to read and to test.
import { addDays, daysBetween, minutesToTime } from '@/utils/dates';
import type { Confidence, Session } from './types';

/** How many minutes a topic needs, depending on how confident the student feels. */
export const NEED_MINUTES: Record<Confidence, number> = { Low: 300, Medium: 240, High: 180 };

const SESSION_MAX = 45; // longest single session (minutes)
const BREAK = 15; // break between two sessions (minutes)
const DAY_START = 17 * 60; // first session of a normal day: 17:00
const DAY_END = 22 * 60; // no session ends after 22:00

export type PlanResult = {
  sessions: Session[];
  neededMinutes: number;
  availableMinutes: number;
  unplacedMinutes: number;
  feasible: boolean;
};

/** Split a topic's minutes into evenly sized sessions of about 45 minutes. */
export function splitMinutes(total: number): number[] {
  const count = Math.max(1, Math.ceil(total / SESSION_MAX));
  const base = Math.floor(total / count / 5) * 5;
  const parts = Array<number>(count).fill(base);
  let rest = total - base * count;
  for (let i = 0; rest > 0; i = (i + 1) % count) {
    parts[i] += 5;
    rest -= 5;
  }
  return parts.sort((a, b) => b - a);
}

type Args = {
  examId: string;
  examDate: string;
  today: string;
  nowMin: number;
  hoursPerDay: number;
  confidence: Record<string, Confidence>;
  topics: string[];
};

export function makePlan({ examId, examDate, today, nowMin, hoursPerDay, confidence, topics }: Args): PlanResult {
  // 1. Every topic becomes a list of sessions; the topic that needs most time goes first.
  const queues = topics.map((topic) => ({
    topic,
    left: splitMinutes(NEED_MINUTES[confidence[topic] ?? 'Medium']),
  }));
  const neededMinutes = queues.reduce((sum, q) => sum + q.left.reduce((a, b) => a + b, 0), 0);
  const order: { topic: string; minutes: number }[] = [];
  for (;;) {
    const open = queues.filter((q) => q.left.length > 0);
    if (open.length === 0) break;
    open.sort((a, b) => b.left.reduce((x, y) => x + y, 0) - a.left.reduce((x, y) => x + y, 0));
    order.push({ topic: open[0].topic, minutes: open[0].left.shift() as number });
  }

  // 2. Fill the days from today until the day before the exam.
  //    On each day we place every session that still fits in the student's hours (first fit).
  const studyDays = Math.max(0, daysBetween(today, examDate));
  const sessions: Session[] = [];
  const left = order.slice();
  let availableMinutes = 0;
  for (let i = 0; i < studyDays; i++) {
    const date = addDays(today, i);
    let t = DAY_START;
    if (i === 0) t = Math.max(DAY_START, Math.ceil((nowMin + 30) / 15) * 15); // today: start a little later than now
    const capacity = hoursPerDay * 60;
    const slots = Math.floor((Math.max(0, DAY_END - t) + BREAK) / (SESSION_MAX + BREAK));
    availableMinutes += Math.min(capacity, slots * SESSION_MAX);
    let used = 0;
    for (;;) {
      const at = left.findIndex((item) => used + item.minutes <= capacity && t + item.minutes <= DAY_END);
      if (at < 0) break;
      const [item] = left.splice(at, 1);
      sessions.push({
        id: `${examId}-${sessions.length + 1}-${Math.random().toString(36).slice(2, 6)}`,
        examId,
        topic: item.topic,
        date,
        start: minutesToTime(t),
        minutes: item.minutes,
        status: 'upcoming',
      });
      used += item.minutes;
      t += item.minutes + BREAK;
    }
  }
  const unplacedMinutes = left.reduce((sum, item) => sum + item.minutes, 0);
  return { sessions, neededMinutes, availableMinutes, unplacedMinutes, feasible: unplacedMinutes === 0 && order.length > 0 };
}

/** The smallest hours-per-day (1 to 4) that makes the plan fit, or null if none does. */
export function suggestHours(args: Omit<Args, 'hoursPerDay'>): number | null {
  for (const h of [1, 2, 3, 4]) {
    if (makePlan({ ...args, hoursPerDay: h }).feasible) return h;
  }
  return null;
}
