import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { Press } from './Press';

export type ButtonKind = 'primary' | 'secondary' | 'link';

type Props = {
  label: string;
  onPress?: () => void;
  kind?: ButtonKind;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Same 3 types x 3 states as the Figma component SS/Button. */
function look(kind: ButtonKind, pressed: boolean, disabled: boolean) {
  if (kind === 'primary') {
    return {
      backgroundColor: disabled ? colors.disabled : pressed ? colors.primaryPressed : colors.primary,
      borderWidth: 0,
      borderColor: 'transparent',
      color: disabled ? colors.disabledText : colors.surface,
      boxShadow: disabled || pressed ? undefined : shadows.button,
    };
  }
  if (kind === 'secondary') {
    return {
      backgroundColor: disabled ? colors.background : pressed ? colors.primarySoft : colors.surface,
      borderWidth: 1.5,
      borderColor: pressed && !disabled ? colors.primary : colors.line,
      color: disabled ? colors.disabledText : colors.primary,
      boxShadow: undefined,
    };
  }
  return {
    backgroundColor: pressed && !disabled ? colors.primarySoft : 'transparent',
    borderWidth: 0,
    borderColor: 'transparent',
    color: disabled ? colors.disabledText : colors.primary,
    boxShadow: undefined,
  };
}

export function Button({ label, onPress, kind = 'primary', disabled = false, style }: Props) {
  return (
    <Press
      containerStyle={styles.wrap}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => {
        const l = look(kind, pressed, disabled);
        return [
          styles.base,
          { backgroundColor: l.backgroundColor, borderWidth: l.borderWidth, borderColor: l.borderColor, boxShadow: l.boxShadow },
          style,
        ];
      }}
    >
      {({ pressed }) => (
        <AppText variant="button" color={look(kind, pressed, disabled).color}>
          {label}
        </AppText>
      )}
    </Press>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'stretch' },
  base: {
    minHeight: 52,
    borderRadius: radius.button,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },
});
