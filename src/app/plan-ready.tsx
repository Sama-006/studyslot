// 05 Plan ready (success state, the end of Task 1)
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { BottomBar, Screen } from '@/components/Screen';
import { SuccessTick } from '@/components/SuccessTick';
import { colors, radius, shadows } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { daysBetween, plural, relDay, shortDate, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

export default function PlanReady() {
  usePageTitle('StudySlot · Plan ready');
  const { examId } = useLocalSearchParams<{ examId: string }>();
  const { getExam, sessions } = useStudy();
  const exam = getExam(examId);
  if (!exam) return <Redirect href="/home" />;

  const mine = sessions.filter((s) => s.examId === exam.id && s.status !== 'skipped').sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const first = mine.find((s) => s.status === 'upcoming') ?? mine[0];
  const today = todayISO();
  const rel = first ? relDay(first.date, today) : '';
  const when = ['today', 'tomorrow', 'yesterday'].includes(rel) ? rel : `on ${rel}`;
  const rows: { icon: IconName; text: string }[] = [
    { icon: 'calendar', text: first ? `First session ${when}, ${first.start}` : 'No sessions yet' },
    { icon: 'list', text: `${plural(mine.length, 'session')} · about ${exam.hoursPerDay ?? 2} h a day` },
    { icon: 'bell', text: 'Reminder 10 minutes before each one' },
  ];

  return (
    <Screen
      scroll
      contentStyle={styles.center}
      footer={
        <BottomBar>
          <Button label="See today's sessions" onPress={() => router.navigate('/today')} />
          <Button kind="secondary" label="Back to Home" onPress={() => router.navigate('/home')} />
        </BottomBar>
      }
    >
      <SuccessTick />
      <AppText variant="title" align="center" accessibilityRole="header">
        Your plan is ready!
      </AppText>
      <AppText variant="body" align="center" color={colors.muted}>
        {`We split ${exam.name} into ${plural(mine.length, 'session')} and will remind you before each one.`}
      </AppText>
      <View style={styles.card}>
        <View style={styles.top}>
          <View style={styles.avatar}>
            <AppText variant="heading" color={colors.primary}>
              {exam.name.charAt(0).toUpperCase()}
            </AppText>
          </View>
          <View style={styles.flex}>
            <AppText variant="cardTitle">{exam.name}</AppText>
            <AppText variant="small" color={colors.muted}>{`${shortDate(exam.date)} · ${plural(Math.max(daysBetween(today, exam.date), 0), 'day')} left`}</AppText>
          </View>
        </View>
        <View style={styles.divider} />
        {rows.map((r) => (
          <View key={r.icon} style={styles.row}>
            <Icon name={r.icon} size={18} color={colors.primary} />
            <AppText variant="body" style={styles.flex}>
              {r.text}
            </AppText>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 14, paddingTop: 40 },
  card: { alignSelf: 'stretch', backgroundColor: colors.surface, borderRadius: radius.card, padding: 16, gap: 12, boxShadow: shadows.card },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  flex: { flex: 1 },
  divider: { height: 1, backgroundColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
