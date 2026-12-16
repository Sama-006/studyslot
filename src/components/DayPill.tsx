import { StyleSheet } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { Press } from './Press';

type Props = { weekday: string; date: string; selected: boolean; onPress: () => void };

export function DayPill({ weekday, date, selected, onPress }: Props) {
  return (
    <Press
      scaleTo={0.94}
      accessibilityRole="button"
      accessibilityLabel={`${weekday} ${date}`}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.pill, selected ? styles.selected : styles.plain]}
    >
      <AppText variant="label" color={selected ? colors.surface : colors.muted}>
        {weekday}
      </AppText>
      <AppText variant="heading" color={selected ? colors.surface : colors.ink}>
        {date}
      </AppText>
    </Press>
  );
}

const styles = StyleSheet.create({
  pill: { width: 64, height: 76, borderRadius: radius.session, alignItems: 'center', justifyContent: 'center', gap: 2 },
  plain: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  selected: { backgroundColor: colors.primary, boxShadow: shadows.button },
});
