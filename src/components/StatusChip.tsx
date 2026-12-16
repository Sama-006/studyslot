import { StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';

export type StatusKind = 'success' | 'warning' | 'error' | 'info' | 'neutral';

const LOOK: Record<StatusKind, { bg: string; fg: string; dot: string }> = {
  success: { bg: colors.successSoft, fg: colors.success, dot: colors.success },
  warning: { bg: colors.sunSoft, fg: colors.ink, dot: colors.sun },
  error: { bg: colors.errorSoft, fg: colors.error, dot: colors.error },
  info: { bg: colors.primarySoft, fg: colors.primary, dot: colors.primary },
  neutral: { bg: colors.line, fg: colors.muted, dot: colors.muted },
};

/** A tiny status label. It always has words, never only a colour. */
export function StatusChip({ kind, label }: { kind: StatusKind; label: string }) {
  const l = LOOK[kind];
  return (
    <View style={[styles.base, { backgroundColor: l.bg }]}>
      <View style={[styles.dot, { backgroundColor: l.dot }]} />
      <AppText variant="label" color={l.fg}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { height: 26, borderRadius: 13, paddingHorizontal: 10, flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
