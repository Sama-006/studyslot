import { StyleSheet, View } from 'react-native';
import { TAP, colors, radius, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { Press } from './Press';
import { StatusChip } from './StatusChip';

export type SessionCardState = 'upcoming' | 'next' | 'done' | 'missed';

type Props = {
  state: SessionCardState;
  time: string;
  length: string;
  title: string;
  detail: string;
  onStart?: () => void;
};

/** Same four states as the Figma component SS/Session card. */
export function SessionCard({ state, time, length, title, detail, onStart }: Props) {
  const done = state === 'done';
  return (
    <View
      accessible={state !== 'next'}
      accessibilityLabel={`${title}, ${detail}, ${time}, ${length}${done ? ', done' : state === 'missed' ? ', missed' : ''}`}
      style={[
        styles.card,
        state === 'next' && { borderWidth: 1.5, borderColor: colors.primary },
        state === 'missed' && { borderWidth: 1.5, borderColor: colors.sun, borderStyle: 'dashed' },
      ]}
    >
      <View style={styles.timeCol}>
        <AppText variant="heading" color={done ? colors.muted : colors.primary}>
          {time}
        </AppText>
        <AppText variant="small" color={colors.muted}>
          {length}
        </AppText>
      </View>
      <View style={styles.text}>
        <AppText variant="cardTitle" color={done ? colors.muted : colors.ink}>
          {title}
        </AppText>
        <AppText variant="small" color={colors.muted}>
          {detail}
        </AppText>
      </View>
      {state === 'next' ? (
        <Press
          scaleTo={0.94}
          accessibilityRole="button"
          accessibilityLabel={`Start ${title}`}
          onPress={onStart}
          style={({ pressed }) => [styles.start, pressed && { backgroundColor: colors.primaryPressed }]}
        >
          <AppText variant="chip" color={colors.surface}>
            Start
          </AppText>
        </Press>
      ) : null}
      {done ? (
        <View style={styles.doneMark}>
          <Icon name="check" size={16} color={colors.success} />
        </View>
      ) : null}
      {state === 'missed' ? <StatusChip kind="warning" label="Missed" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    borderRadius: radius.session,
    backgroundColor: colors.surface,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    boxShadow: shadows.card,
  },
  timeCol: { gap: 2, minWidth: 56 },
  text: { flex: 1, gap: 2 },
  start: {
    minHeight: TAP,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneMark: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.successSoft, alignItems: 'center', justifyContent: 'center' },
});
