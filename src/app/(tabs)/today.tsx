// 06 Today (Task 2 starts here)
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { FadeIn } from '@/components/FadeIn';
import { Halo } from '@/components/Halo';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { SectionRow } from '@/components/SectionRow';
import { SessionCard } from '@/components/SessionCard';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import type { Session } from '@/store/types';
import { dayLabel, plural, shortDate, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

const byTime = (a: Session, b: Session) => (a.date + a.start).localeCompare(b.date + b.start);

export default function Today() {
  usePageTitle('StudySlot · Today');
  const { sessions, getExam, isMissed } = useStudy();
  const today = todayISO();
  const todays = sessions.filter((s) => s.date === today && s.status !== 'skipped').sort(byTime);
  const open = todays.filter((s) => s.status === 'upcoming');
  const nextUp = open[0];
  const later = open.slice(1);
  const done = todays.filter((s) => s.status === 'done');
  const missed = sessions.filter(isMissed).sort(byTime);
  const comingUp = sessions.filter((s) => s.status === 'upcoming' && s.date > today).sort(byTime).slice(0, 4);
  const nextDay = comingUp[0];
  const examName = (s: Session) => getExam(s.examId)?.name ?? '';

  return (
    <Screen tab title={`Today · ${shortDate(today)}`} showBack={false}>
      {missed.length > 0 ? (
        <Banner
          kind="warning"
          message={`${plural(missed.length, 'missed session')} from earlier · Fix it`}
          onPress={() => router.push({ pathname: '/missed/[id]', params: { id: missed[0].id } })}
        />
      ) : null}

      {todays.length > 0 ? (
        <>
          <ProgressBar done={done.length} total={todays.length} />
          {nextUp ? (
            <>
              <SectionRow title="Next up" />
              <FadeIn delay={80}>
              <SessionCard
                state="next"
                time={nextUp.start}
                length={`${nextUp.minutes} min`}
                title={nextUp.topic}
                detail={examName(nextUp)}
                onStart={() => router.push({ pathname: '/session/[id]', params: { id: nextUp.id } })}
              />
              </FadeIn>
            </>
          ) : null}
          {later.length > 0 ? (
            <>
              <SectionRow title="Later today" />
              {later.map((s, i) => (
                <FadeIn key={s.id} delay={160 + i * 70}>
                  <SessionCard state="upcoming" time={s.start} length={`${s.minutes} min`} title={s.topic} detail={examName(s)} />
                </FadeIn>
              ))}
            </>
          ) : null}
          {done.length > 0 ? (
            <>
              <SectionRow title="Done" />
              {done.map((s, i) => (
                <FadeIn key={s.id} delay={240 + i * 70}>
                  <SessionCard state="done" time={s.start} length={`${s.minutes} min`} title={s.topic} detail={examName(s)} />
                </FadeIn>
              ))}
            </>
          ) : null}
        </>
      ) : (
        <FadeIn style={styles.empty}>
          <Halo size={160} background={colors.primarySoft} icon="calendar" iconSize={64} iconColor={colors.primary} />
          <AppText variant="title" align="center" accessibilityRole="header">
            Nothing planned today
          </AppText>
          <AppText variant="body" align="center" color={colors.muted}>
            {nextDay
              ? `Your next session is ${dayLabel(nextDay.date, today).toLowerCase()} at ${nextDay.start}.`
              : 'Add an exam and StudySlot builds your plan.'}
          </AppText>
          {!nextDay ? <Button label="Add exam" onPress={() => router.push('/add-exam')} /> : null}
        </FadeIn>
      )}

      {comingUp.length > 0 ? (
        <>
          <SectionRow title="Coming up" hint="Your next sessions" />
          {comingUp.map((s, i) => (
            <FadeIn key={s.id} delay={120 + i * 70}>
              <SessionCard
                state="upcoming"
                time={s.start}
                length={`${s.minutes} min`}
                title={s.topic}
                detail={`${examName(s)} · ${dayLabel(s.date, today)}`}
              />
            </FadeIn>
          ))}
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', gap: 12, paddingTop: 16, paddingBottom: 8, paddingHorizontal: 8 },
});
