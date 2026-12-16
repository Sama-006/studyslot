import { useState } from 'react';
import { StyleSheet, TextInput, View, type KeyboardTypeOptions } from 'react-native';
import { colors, radius } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon } from './Icon';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  keyboardType?: KeyboardTypeOptions;
};

/** Default, Focused, Error and Disabled, like the Figma component SS/Input. */
export function Input({ label, value, onChangeText, placeholder, error, disabled = false, keyboardType }: Props) {
  const [focused, setFocused] = useState(false);
  const borderColor = error ? colors.error : focused ? colors.primary : colors.line;
  return (
    <View style={styles.wrap}>
      <AppText variant="label">{label}</AppText>
      <View
        style={[
          styles.box,
          { borderColor, borderWidth: error || focused ? 1.5 : 1, backgroundColor: disabled ? colors.disabled : colors.surface },
        ]}
      >
        <TextInput
          accessibilityLabel={label}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.muted}
          editable={!disabled}
          keyboardType={keyboardType}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, { color: disabled ? colors.disabledText : colors.ink }]}
        />
      </View>
      {error ? (
        <View style={styles.error} accessibilityRole="alert">
          <Icon name="alert-circle" size={16} color={colors.error} />
          <AppText variant="small" color={colors.error} style={styles.flex}>
            {error}
          </AppText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  box: { minHeight: 52, borderRadius: radius.input, paddingHorizontal: 16, justifyContent: 'center' },
  input: { fontFamily: 'Nunito_400Regular', fontSize: 15, paddingVertical: 12, outlineWidth: 0 },
  error: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  flex: { flex: 1 },
});
