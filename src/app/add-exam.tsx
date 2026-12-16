// 02 Add exam
import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BottomBar, Screen } from '@/components/Screen';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Input } from '@/components/Input';
import { SectionRow } from '@/components/SectionRow';
import { useStudy } from '@/store/StudyContext';
import { addDays, parseUserDate, shortDate, todayISO } from '@/utils/dates';
import { usePageTitle } from '@/utils/usePageTitle';

const TOPICS = ['Atoms', 'Bonding', 'Acids and bases', 'Reactions', 'Organic'];
const DATE_OFFSETS = [5, 8, 12, 16];

export default function AddExam() {
  usePageTitle('StudySlot · Add exam');
  const { addExam } = useStudy();
  const today = todayISO();
  const dates = DATE_OFFSETS.map((n) => addDays(today, n));

  const [name, setName] = useState('');
  const [picked, setPicked] = useState<string | 'other' | null>(null);
  const [otherText, setOtherText] = useState('');
  const [topics, setTopics] = useState<string[]>([]);

  // "Other date": the student types a date, and we check it
  const otherDate = parseUserDate(otherText);
  let otherError: string | undefined;
  if (picked === 'other' && otherText.trim() !== '') {
    if (!otherDate) otherError = `Use the format YYYY-MM-DD, like ${addDays(today, 21)}`;
    else if (otherDate <= today) otherError = 'Choose a day after today';
  }
  const chosenDate = picked === 'other' ? (otherDate && otherDate > today ? otherDate : null) : picked;
  const valid = name.trim().length >= 2 && chosenDate !== null && topics.length > 0;

  const toggle = (t: string) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const next = () => {
    if (!valid || !chosenDate) return;
    const examId = addExam({ name: name.trim(), date: chosenDate, topics: TOPICS.filter((t) => topics.includes(t)) });
    router.push({ pathname: '/study-time', params: { examId } });
  };

  return (
    <Screen
      title="Add exam"
      footer={
        <BottomBar>
          <Button label="Next" disabled={!valid} onPress={next} />
        </BottomBar>
      }
    >
      <Input label="Exam name" value={name} onChangeText={setName} placeholder="For example: Chemistry" />
      <SectionRow title="Exam date" hint="Pick one" />
      <View style={styles.chips}>
        {dates.map((d) => (
          <Chip key={d} label={shortDate(d)} selected={picked === d} onPress={() => setPicked(d)} />
        ))}
        <Chip label="Other date" selected={picked === 'other'} onPress={() => setPicked('other')} />
      </View>
      {picked === 'other' ? (
        <Input label="Your date" value={otherText} onChangeText={setOtherText} placeholder="YYYY-MM-DD" error={otherError} keyboardType="numbers-and-punctuation" />
      ) : null}
      <SectionRow title="Topics to study" hint={`${topics.length} chosen`} />
      <View style={styles.chips}>
        {TOPICS.map((t) => (
          <Chip key={t} label={t} selected={topics.includes(t)} onPress={() => toggle(t)} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
