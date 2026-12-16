// 10 Moved (success state, the end of Task 2)
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { BottomBar, Screen } from '@/components/Screen';
import { SessionCard } from '@/components/SessionCard';
import { SuccessTick } from '@/components/SuccessTick';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { relDay } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

export default function Moved() {
  usePageTitle('StudySlot · Session moved');
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSession, getExam } = useStudy();
  const session = getSession(id);
  if (!session) return <Redirect href="/home" />;
  const exam = getExam(session.examId);

  return (
    <Screen
      contentStyle={styles.center}
      footer={
        <BottomBar>
          <Button label="Back to Home" onPress={() => router.navigate('/home')} />
          <Button kind="secondary" label="Back to Today" onPress={() => router.navigate('/today')} />
        </BottomBar>
      }
    >
      <SuccessTick />
      <AppText variant="title" align="center" accessibilityRole="header">
        Session moved!
      </AppText>
      <AppText variant="body" align="center" color={colors.muted}>
        {`${session.topic} is now ${relDay(session.date)} at ${session.start}. Your plan is up to date.`}
      </AppText>
      <View style={styles.stretch}>
      <SessionCard
        state="upcoming"
        time={session.start}
        length={`${session.minutes} min`}
        title={session.topic}
        detail={`${exam?.name ?? ''} · ${relDay(session.date)}`}
      />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 14, paddingTop: 56 },
  stretch: { alignSelf: 'stretch' },
});
