// 08 Missed session
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Halo } from '@/components/Halo';
import { BottomBar, Screen } from '@/components/Screen';
import { SessionCard } from '@/components/SessionCard';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { relDay } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

export default function MissedSession() {
  usePageTitle('StudySlot · Missed session');
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSession, getExam, skipSession } = useStudy();
  const session = getSession(id);
  if (!session) return <Redirect href="/today" />;
  const exam = getExam(session.examId);

  return (
    <Screen
      title="Missed session"
      contentStyle={styles.center}
      footer={
        <BottomBar>
          <Button label="Reschedule" onPress={() => router.push({ pathname: '/reschedule/[id]', params: { id: session.id } })} />
        </BottomBar>
      }
    >
      <Halo size={150} background={colors.sunSoft} icon="clock" iconSize={64} iconColor={colors.ink} />
      <AppText variant="title" align="center" accessibilityRole="header">
        You missed a session
      </AppText>
      <AppText variant="body" align="center" color={colors.muted}>
        Nothing is lost. Your plan can adjust.
      </AppText>
      <SessionCard
        state="missed"
        time={session.start}
        length={`${session.minutes} min`}
        title={session.topic}
        detail={`${exam?.name ?? ''} · ${relDay(session.date)}`}
      />
      <Button
        kind="link"
        label="Skip this session"
        onPress={() => {
          skipSession(session.id);
          router.replace('/today');
        }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'stretch', gap: 14, paddingTop: 16 },
});
