// 09 Pick new time
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { DayPill } from '@/components/DayPill';
import { BottomBar, Screen } from '@/components/Screen';
import { SectionRow } from '@/components/SectionRow';
import { SessionCard } from '@/components/SessionCard';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { addDays, dayNumber, daysBetween, monthYear, nowMinutes, relDay, timeToMinutes, todayISO, weekday } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

const MORNING = ['08:30', '10:00', '11:30'];
const AFTERNOON = ['14:00', '17:00', '19:00'];

export default function Reschedule() {
  usePageTitle('StudySlot · Pick a new time');
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getSession, getExam, reschedule } = useStudy();
  const session = getSession(id);
  const [dayIndex, setDayIndex] = useState(0);
  const [wanted, setWanted] = useState('17:00');
  if (!session) return <Redirect href="/today" />;
  const exam = getExam(session.examId);

  const today = todayISO();
  const count = exam ? Math.min(5, Math.max(daysBetween(today, exam.date), 0)) : 5;
  const days = Array.from({ length: count }, (_, i) => addDays(today, i));
  const day = days[Math.min(dayIndex, Math.max(days.length - 1, 0))];
  // a time that has already passed today cannot be chosen
  const past = (t: string) => day === today && timeToMinutes(t) <= nowMinutes();
  const firstFree = [...MORNING, ...AFTERNOON].find((t) => !past(t));
  const time = day && !past(wanted) ? wanted : firstFree;
  const canMove = Boolean(day && time);

  return (
    <Screen
      title="Pick a new time"
      footer={
        <BottomBar>
          <Button
            label="Confirm new time"
            disabled={!canMove}
            onPress={() => {
              if (!day || !time) return;
              reschedule(session.id, day, time);
              router.replace({ pathname: '/moved', params: { id: session.id } });
            }}
          />
        </BottomBar>
      }
    >
      <SessionCard
        state="missed"
        time={session.start}
        length={`${session.minutes} min`}
        title={session.topic}
        detail={`${exam?.name ?? ''} · ${relDay(session.date, today)}`}
      />
      <SectionRow title="Pick a day" hint={day ? monthYear(day) : undefined} />
      <View style={styles.days}>
        {days.map((d, i) => (
          <DayPill key={d} weekday={weekday(d)} date={dayNumber(d)} selected={i === dayIndex} onPress={() => setDayIndex(i)} />
        ))}
      </View>
      <AppText variant="label" color={colors.muted}>
        MORNING
      </AppText>
      <View style={styles.row}>
        {MORNING.map((t) => (
          <Chip key={t} label={t} fill disabled={past(t)} selected={time === t} onPress={() => setWanted(t)} />
        ))}
      </View>
      <AppText variant="label" color={colors.muted}>
        AFTERNOON
      </AppText>
      <View style={styles.row}>
        {AFTERNOON.map((t) => (
          <Chip key={t} label={t} fill disabled={past(t)} selected={time === t} onPress={() => setWanted(t)} />
        ))}
      </View>
      {canMove && day && time ? (
        <Banner kind="info" message={`Moves ${session.topic} to ${relDay(day, today)} at ${time}`} />
      ) : (
        <Banner kind="error" message="No free time before your exam. Choose a later exam date in Add exam." />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  days: { flexDirection: 'row', justifyContent: 'space-between' },
  row: { flexDirection: 'row', gap: 10 },
});
