// 01 Home and 01 Home · empty
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { ExamCard } from '@/components/ExamCard';
import { FadeIn } from '@/components/FadeIn';
import { Halo } from '@/components/Halo';
import { HeroCard } from '@/components/HeroCard';
import { Logo } from '@/components/Logo';
import { Screen } from '@/components/Screen';
import { SectionRow } from '@/components/SectionRow';
import { Tile } from '@/components/Tile';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { daysBetween, dayLabel, plural, shortDate, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
};

export default function Home() {
  usePageTitle('StudySlot · Home');
  const { exams, sessions, isMissed } = useStudy();
  const today = todayISO();

  // ---- empty state: no exams yet ----
  if (exams.length === 0) {
    return (
      <Screen tab scroll={false} contentStyle={styles.fill}>
        <Logo />
        <View style={styles.empty}>
          <Halo size={220} background={colors.primarySoft} icon="calendar" iconSize={90} iconColor={colors.primary} />
          <AppText variant="title" align="center" accessibilityRole="header">
            No exams yet
          </AppText>
          <AppText variant="body" align="center" color={colors.muted}>
            Add your first exam and StudySlot builds a daily plan in under a minute.
          </AppText>
          <Button label="Add your first exam" onPress={() => router.push('/add-exam')} />
        </View>
      </Screen>
    );
  }

  const upcoming = sessions
    .filter((s) => s.status === 'upcoming' && !isMissed(s))
    .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  const next = upcoming[0];
  const nextExam = [...exams].filter((e) => e.date > today).sort((a, b) => a.date.localeCompare(b.date))[0];
  const unplanned = exams.find((e) => !e.planned);
  const missed = sessions.filter(isMissed).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0];

  return (
    <Screen tab>
      <Logo />
      <View style={styles.greeting}>
        <AppText variant="title" accessibilityRole="header">
          {greeting()}
        </AppText>
        <AppText variant="body" color={colors.muted}>
          {nextExam ? `${nextExam.name} exam in ${plural(daysBetween(today, nextExam.date), 'day')}` : 'Add an exam to get a plan'}
        </AppText>
      </View>

      {next ? (
        <HeroCard
          eyebrow="NEXT SESSION"
          title={next.topic}
          when={`${dayLabel(next.date, today)} · ${next.start} · ${next.minutes} min`}
          action="See today's plan"
          onPress={() => router.navigate('/today')}
        />
      ) : (
        <HeroCard
          eyebrow="NEXT STEP"
          title={unplanned ? `Plan ${unplanned.name}` : 'Add an exam'}
          when={unplanned ? 'It has no study plan yet' : 'Start with the date'}
          action={unplanned ? 'Make a plan' : 'Add exam'}
          onPress={() => (unplanned ? router.push({ pathname: '/study-time', params: { examId: unplanned.id } }) : router.push('/add-exam'))}
        />
      )}

      <View style={styles.tiles}>
        <Tile label="Add exam" icon="plus" background={colors.primarySoft} iconColor={colors.primary} onPress={() => router.push('/add-exam')} />
        <Tile label="Session Time" icon="clock" background={colors.successSoft} iconColor={colors.success} onPress={() => router.navigate('/today')} />
        <Tile
          label="Reschedule"
          icon="rotate-ccw"
          background={colors.sunSoft}
          iconColor={colors.ink}
          onPress={() => (missed ? router.push({ pathname: '/missed/[id]', params: { id: missed.id } }) : router.navigate('/today'))}
        />
      </View>

      <SectionRow title="Your exams" hint={plural(exams.length, 'exam')} />
      {exams.map((e, i) => {
        const count = sessions.filter((s) => s.examId === e.id).length;
        return (
          <FadeIn key={e.id} delay={120 + i * 80}>
          <ExamCard
            name={e.name}
            detail={`${shortDate(e.date)} · ${plural(Math.max(daysBetween(today, e.date), 0), 'day')} left`}
            planned={e.planned}
            sessionCount={count}
            onPress={() =>
              e.planned
                ? router.push({ pathname: '/plan-ready', params: { examId: e.id } })
                : router.push({ pathname: '/study-time', params: { examId: e.id } })
            }
          />
          </FadeIn>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, paddingHorizontal: 8, paddingBottom: 80 },
  greeting: { gap: 2 },
  tiles: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
});
