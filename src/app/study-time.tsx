// 03 Study time (and 03 Study time · error)
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { BottomBar, Screen } from '@/components/Screen';
import { SectionRow } from '@/components/SectionRow';
import { makePlan, suggestHours } from '@/store/planner';
import { useStudy } from '@/store/StudyContext';
import type { Confidence } from '@/store/types';
import { hoursLabel, nowMinutes, shortDate, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

const LEVELS: Confidence[] = ['Low', 'Medium', 'High'];

export default function StudyTime() {
  usePageTitle('StudySlot · Study time');
  const { examId } = useLocalSearchParams<{ examId: string }>();
  const { getExam, setPlanInput } = useStudy();
  const exam = getExam(examId);
  const [hours, setHours] = useState(2);
  const [confidence, setConfidence] = useState<Record<string, Confidence>>({});
  if (!exam) return <Redirect href="/home" />;

  const level = (t: string): Confidence => confidence[t] ?? 'Medium';
  const all = Object.fromEntries(exam.topics.map((t) => [t, level(t)])) as Record<string, Confidence>;
  const args = { examId: exam.id, examDate: exam.date, today: todayISO(), nowMin: nowMinutes(), confidence: all, topics: exam.topics };
  const plan = makePlan({ ...args, hoursPerDay: hours });
  const better = suggestHours(args);

  return (
    <Screen
      title="Study time"
      footer={
        <BottomBar>
          <Button
            label="Plan my sessions"
            disabled={!plan.feasible}
            onPress={() => {
              setPlanInput({ examId: exam.id, hoursPerDay: hours, confidence: all });
              router.push('/planning');
            }}
          />
        </BottomBar>
      }
    >
      <SectionRow title="Hours per day" hint="Pick one" />
      <View style={styles.row}>
        {[1, 2, 3, 4].map((h) => (
          <Chip key={h} label={`${h} h`} fill selected={hours === h} onPress={() => setHours(h)} />
        ))}
      </View>

      <SectionRow title="How confident are you?" hint="Low gets more time" />
      {exam.topics.map((t) => (
        <View key={t} style={styles.topic}>
          <AppText variant="cardTitle">{t}</AppText>
          <View style={styles.row}>
            {LEVELS.map((l) => (
              <Chip key={l} label={l} fill selected={level(t) === l} onPress={() => setConfidence((c) => ({ ...c, [t]: l }))} />
            ))}
          </View>
        </View>
      ))}

      {plan.feasible ? (
        <Banner key="fits" kind="info" message={`${hours} h a day covers every topic before ${shortDate(exam.date)}.`} />
      ) : (
        <Banner
          key="too-little"
          kind="error"
          message={`You need about ${hoursLabel(plan.neededMinutes)}, but ${hours} h a day gives only ${hoursLabel(plan.availableMinutes)}. ${
            better ? `Tap here to choose ${better} h a day.` : 'Pick a later exam date.'
          }`}
          onPress={better ? () => setHours(better) : undefined}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  topic: { gap: 8 },
});
