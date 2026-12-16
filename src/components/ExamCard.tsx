import { StyleSheet, View } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { Press } from './Press';
import { StatusChip } from './StatusChip';

type Props = { name: string; detail: string; planned: boolean; sessionCount: number; onPress: () => void };

export function ExamCard({ name, detail, planned, sessionCount, onPress }: Props) {
  const status = planned ? `${sessionCount} sessions` : 'No plan yet';
  return (
    <Press
      scaleTo={0.98}
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${detail}. ${status}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: colors.primarySoft }]}
    >
      <View style={styles.avatar}>
        <AppText variant="heading" color={colors.primary}>
          {name.charAt(0).toUpperCase()}
        </AppText>
      </View>
      <View style={styles.text}>
        <AppText variant="cardTitle">{name}</AppText>
        <AppText variant="small" color={colors.muted}>
          {detail}
        </AppText>
      </View>
      <StatusChip kind={planned ? 'success' : 'warning'} label={status} />
    </Press>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    boxShadow: shadows.card,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, gap: 2 },
});
