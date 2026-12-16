import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, type IconName } from './Icon';
import { Press } from './Press';

export type BannerKind = 'info' | 'warning' | 'success' | 'error';

const LOOK: Record<BannerKind, { bg: string; icon: IconName; color: string }> = {
  info: { bg: colors.primarySoft, icon: 'clock', color: colors.primary },
  warning: { bg: colors.sunSoft, icon: 'alert-circle', color: colors.ink },
  success: { bg: colors.successSoft, icon: 'check', color: colors.success },
  error: { bg: colors.errorSoft, icon: 'alert-circle', color: colors.error },
};

type Props = { kind?: BannerKind; message: string; onPress?: () => void };

/** A short message with an icon: colour is never the only signal. */
export function Banner({ kind = 'info', message, onPress }: Props) {
  const l = LOOK[kind];
  const content = (
    <>
      <Icon name={l.icon} size={20} color={l.color} />
      <AppText variant="small" style={styles.text}>
        {message}
      </AppText>
    </>
  );
  if (onPress) {
    return (
      <Press
        scaleTo={0.985}
        accessibilityRole="button"
        accessibilityLabel={message}
        onPress={onPress}
        style={({ pressed }) => [styles.base, { backgroundColor: l.bg }, pressed && { opacity: 0.85 }]}
      >
        {content}
      </Press>
    );
  }
  return (
    <View
      accessibilityRole={kind === 'error' || kind === 'warning' ? 'alert' : undefined}
      style={[styles.base, { backgroundColor: l.bg }]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 52, borderRadius: radius.banner, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  text: { flex: 1 },
});
