// Demo data for "I already have an account": a Chemistry plan with one missed session from yesterday.
import { addDays, todayISO } from '@/utils/dates';
import type { Exam, Session } from './types';

export function makeDemo(): { exams: Exam[]; sessions: Session[] } {
  const today = todayISO();
  const topics = ['Atoms', 'Bonding', 'Acids and bases'];
  const exams: Exam[] = [
    { id: 'chem', name: 'Chemistry', date: addDays(today, 17), topics, planned: true, hoursPerDay: 2 },
    { id: 'phys', name: 'Physics', date: addDays(today, 20), topics: ['Motion', 'Forces', 'Energy'], planned: false },
  ];
  const s = (n: number, topic: string, dayOffset: number, start: string, minutes: number, status: Session['status'] = 'upcoming'): Session => ({
    id: `chem-${n}`,
    examId: 'chem',
    topic,
    date: addDays(today, dayOffset),
    start,
    minutes,
    status,
  });
  const sessions: Session[] = [
    s(1, 'Acids and bases', -1, '18:00', 45), // missed: it is in the past and not done
    s(2, 'Atoms', 0, '17:00', 45, 'done'),
    s(3, 'Bonding', 0, '18:00', 45),
    s(4, 'Acids and bases', 0, '20:00', 30),
  ];
  let n = 5;
  for (let d = 1; d <= 6; d++) {
    sessions.push(s(n++, topics[(d - 1) % 3], d, '17:00', 45));
    sessions.push(s(n++, topics[d % 3], d, '18:00', 45));
  }
  return { exams, sessions };
}
