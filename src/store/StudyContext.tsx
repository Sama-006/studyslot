// All app data lives here: exams and sessions. It is saved on the device, so a refresh keeps it.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { nowMinutes, todayISO } from '@/utils/dates';
import { makePlan, type PlanResult } from './planner';
import { makeDemo } from './seed';
import type { Confidence, Exam, PlanInput, Session } from './types';

const KEY = 'studyslot-data-v1';

type Data = { exams: Exam[]; sessions: Session[] };

type StudyApi = {
  ready: boolean;
  exams: Exam[];
  sessions: Session[];
  planInput: PlanInput | null;
  getExam: (id: string | undefined) => Exam | undefined;
  getSession: (id: string | undefined) => Session | undefined;
  isMissed: (s: Session) => boolean;
  addExam: (e: { name: string; date: string; topics: string[] }) => string;
  setPlanInput: (input: PlanInput) => void;
  createPlan: (input: PlanInput) => PlanResult | null;
  markDone: (id: string) => void;
  skipSession: (id: string) => void;
  reschedule: (id: string, date: string, start: string) => void;
  startFresh: () => void;
  loadDemo: () => void;
};

const Ctx = createContext<StudyApi | null>(null);

export function StudyProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Data>({ exams: [], sessions: [] });
  const [ready, setReady] = useState(false);
  const [planInput, setPlanInputState] = useState<PlanInput | null>(null);
  const counter = useRef(0);

  // load once
  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (alive && raw) setData(JSON.parse(raw) as Data);
      })
      .catch(() => {})
      .finally(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, []);

  // save on every change
  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, ready]);

  const getExam = useCallback((id: string | undefined) => data.exams.find((e) => e.id === id), [data.exams]);
  const getSession = useCallback((id: string | undefined) => data.sessions.find((s) => s.id === id), [data.sessions]);
  const isMissed = useCallback((s: Session) => s.status === 'upcoming' && s.date < todayISO(), []);

  const addExam = useCallback((e: { name: string; date: string; topics: string[] }) => {
    counter.current += 1;
    const id = `exam-${Date.now()}-${counter.current}`;
    setData((d) => ({ ...d, exams: [...d.exams, { id, name: e.name, date: e.date, topics: e.topics, planned: false }] }));
    return id;
  }, []);

  const setPlanInput = useCallback((input: PlanInput) => setPlanInputState(input), []);

  const createPlan = useCallback(
    (input: PlanInput): PlanResult | null => {
      const exam = data.exams.find((e) => e.id === input.examId);
      if (!exam) return null;
      const result = makePlan({
        examId: exam.id,
        examDate: exam.date,
        today: todayISO(),
        nowMin: nowMinutes(),
        hoursPerDay: input.hoursPerDay,
        confidence: input.confidence,
        topics: exam.topics,
      });
      setData((d) => ({
        exams: d.exams.map((e) => (e.id === exam.id ? { ...e, planned: true, hoursPerDay: input.hoursPerDay } : e)),
        sessions: [...d.sessions.filter((s) => s.examId !== exam.id), ...result.sessions],
      }));
      return result;
    },
    [data.exams],
  );

  const update = (id: string, patch: Partial<Session>) =>
    setData((d) => ({ ...d, sessions: d.sessions.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
  const markDone = useCallback((id: string) => update(id, { status: 'done' }), []);
  const skipSession = useCallback((id: string) => update(id, { status: 'skipped' }), []);
  const reschedule = useCallback((id: string, date: string, start: string) => update(id, { date, start, status: 'upcoming' }), []);

  const startFresh = useCallback(() => {
    setData({ exams: [], sessions: [] });
    setPlanInputState(null);
  }, []);
  const loadDemo = useCallback(() => {
    setData(makeDemo());
    setPlanInputState(null);
  }, []);

  const value = useMemo<StudyApi>(
    () => ({
      ready,
      exams: data.exams,
      sessions: data.sessions,
      planInput,
      getExam,
      getSession,
      isMissed,
      addExam,
      setPlanInput,
      createPlan,
      markDone,
      skipSession,
      reschedule,
      startFresh,
      loadDemo,
    }),
    [ready, data, planInput, getExam, getSession, isMissed, addExam, setPlanInput, createPlan, markDone, skipSession, reschedule, startFresh, loadDemo],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStudy(): StudyApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStudy must be used inside StudyProvider');
  return v;
}

export type { Confidence };
