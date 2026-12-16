// 07 Session: a real countdown. Tap the ring to pause.
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { AppText } from '@/components/AppText';
import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { BottomBar, Screen } from '@/components/Screen';
import { TimerRing } from '@/components/TimerRing';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { relDay, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

export default function SessionScreen() {
  usePageTitle('StudySlot · Session');
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSession, getExam, sessions, markDone } = useStudy();
  const session = getSession(id);
  const total = (session?.minutes ?? 0) * 60;
  const [remaining, setRemaining] = useState(total);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || remaining <= 0) return;
    const timer = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(timer);
  }, [paused, remaining]);

  if (!session) return <Redirect href="/today" />;
  const exam = getExam(session.examId);
  const today = todayISO();
  const after = sessions
    .filter((s) => s.id !== session.id && s.status === 'upcoming' && s.date >= today)
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0];

  return (
    <Screen
      title="Session"
      scroll={false}
      contentStyle={styles.center}
      footer={
        <BottomBar>
          <Button
            label="Done"
            onPress={() => {
              markDone(session.id);
              router.replace('/today');
            }}
          />
        </BottomBar>
      }
    >
      <AppText variant="heading" align="center">{`${exam?.name ?? ''} · ${session.topic}`}</AppText>
      <TimerRing remaining={remaining} total={total} paused={paused} onToggle={() => setPaused((p) => !p)} />
      <AppText variant="small" align="center" color={colors.muted}>
        {remaining <= 0 ? 'Well done. Tap Done to save it.' : 'Tap the ring to pause'}
      </AppText>
      <Banner kind="info" message={after ? `Next: ${after.topic} ${relDay(after.date, today)} at ${after.start}` : 'This is your last session for now'} />
      <Button kind="link" label="End early" onPress={() => router.push({ pathname: '/reschedule/[id]', params: { id: session.id } })} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'stretch', gap: 16, paddingTop: 8 },
});
