import { StyleSheet, View } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { Press } from './Press';

type Props = { eyebrow: string; title: string; when: string; action: string; onPress: () => void };

/** The big card on Home: it answers "what do I study next?" before anything else. */
export function HeroCard({ eyebrow, title, when, action, onPress }: Props) {
  return (
    <Press
      scaleTo={0.985}
      accessibilityRole="button"
      accessibilityLabel={`${eyebrow}: ${title}, ${when}. ${action}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: colors.primaryPressed }]}
    >
      <View style={styles.decor} />
      <View style={styles.tile}>
        <View style={styles.band} />
        <View style={styles.dot} />
      </View>
      <View style={styles.info}>
        <AppText variant="label" color={colors.surface}>
          {eyebrow}
        </AppText>
        <AppText variant="title" color={colors.surface}>
          {title}
        </AppText>
        <AppText variant="body" color={colors.surface}>
          {when}
        </AppText>
      </View>
      <View style={styles.pill}>
        <AppText variant="chip" color={colors.primary}>
          {action}
        </AppText>
        <Icon name="chevron-right" size={14} color={colors.primary} />
      </View>
    </Press>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 172,
    borderRadius: radius.hero,
    backgroundColor: colors.primary,
    padding: 20,
    justifyContent: 'space-between',
    overflow: 'hidden',
    boxShadow: shadows.hero,
  },
  decor: { position: 'absolute', right: -60, top: -60, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.12)' },
  tile: { position: 'absolute', right: 20, top: 48, width: 84, height: 92, borderRadius: 18, backgroundColor: colors.surface, overflow: 'hidden' },
  band: { position: 'absolute', left: 0, top: 0, width: 84, height: 26, backgroundColor: colors.primarySoft },
  dot: { position: 'absolute', left: 29, top: 46, width: 26, height: 26, borderRadius: 13, backgroundColor: colors.sun },
  info: { gap: 4, maxWidth: '62%' },
  pill: {
    alignSelf: 'flex-start',
    height: 36,
    borderRadius: 18,
    paddingLeft: 16,
    paddingRight: 12,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
