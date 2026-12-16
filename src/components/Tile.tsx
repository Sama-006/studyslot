import { StyleSheet, View } from 'react-native';
import { colors, radius } from '@/constants/theme';
import { AppText } from './AppText';
import { Press } from './Press';
import { Icon, type IconName } from './Icon';

type Props = { label: string; icon: IconName; background: string; iconColor: string; onPress: () => void };

/** A quick action: a 64 px coloured bubble with a 26 px icon and a label. */
export function Tile({ label, icon, background, iconColor, onPress }: Props) {
  return (
    <Press scaleTo={0.94} accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.tile}>
      <View style={[styles.bubble, { backgroundColor: background }]}>
        <Icon name={icon} size={26} color={iconColor} />
      </View>
      <AppText variant="label" align="center">
        {label}
      </AppText>
    </Press>
  );
}

const styles = StyleSheet.create({
  tile: { alignItems: 'center', gap: 8, minWidth: 72 },
  bubble: { width: 64, height: 64, borderRadius: radius.card, alignItems: 'center', justifyContent: 'center' },
});
