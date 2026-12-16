// 04 Planning… (loading state): the plan is made, then the screen moves on by itself
import { Redirect, router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { AppText } from '@/components/AppText';
import { Halo } from '@/components/Halo';
import { Screen } from '@/components/Screen';
import { Spinner } from '@/components/Spinner';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { daysBetween, plural, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

export default function Planning() {
  usePageTitle('StudySlot · Planning your sessions');
  const { planInput, createPlan, getExam } = useStudy();
  const started = useRef(false);
  const exam = getExam(planInput?.examId);

  useEffect(() => {
    if (!planInput || started.current) return;
    started.current = true;
    createPlan(planInput);
    const timer = setTimeout(() => router.replace({ pathname: '/plan-ready', params: { examId: planInput.examId } }), 1400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!planInput || !exam) return <Redirect href="/home" />;
  return (
    <Screen scroll={false} contentStyle={styles.center}>
      <Halo size={220} background={colors.primarySoft} icon="calendar" iconSize={90} iconColor={colors.primary} />
      <AppText variant="title" align="center" accessibilityRole="header" accessibilityLiveRegion="polite">
        Building your plan…
      </AppText>
      <AppText variant="body" align="center" color={colors.muted}>
        {`Splitting ${plural(exam.topics.length, 'topic')} across ${plural(Math.max(daysBetween(todayISO(), exam.date), 1), 'day')}. This takes a few seconds.`}
      </AppText>
      <Spinner />
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 24 },
});
