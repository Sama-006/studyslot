import { StyleSheet } from 'react-native';
import { TAP, colors, radius } from '@/constants/theme';
import { AppText } from './AppText';
import { Press } from './Press';

type Props = {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  fill?: boolean; // share the row equally with the other chips
  onPress?: () => void;
};

export function Chip({ label, selected = false, disabled = false, fill = false, onPress }: Props) {
  return (
    <Press
      containerStyle={fill ? styles.fillBox : undefined}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        selected ? styles.selected : styles.plain,
        disabled && styles.disabled,
        pressed && !disabled && { opacity: 0.85 },
      ]}
    >
      <AppText variant="chip" color={disabled ? colors.disabledText : selected ? colors.surface : colors.ink}>
        {label}
      </AppText>
    </Press>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: TAP,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fillBox: { flex: 1 },
  plain: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line },
  selected: { backgroundColor: colors.primary, borderWidth: 1, borderColor: colors.primary },
  disabled: { backgroundColor: colors.background, borderColor: colors.line },
});
