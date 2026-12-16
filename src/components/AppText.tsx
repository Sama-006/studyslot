import { Text, type TextProps, type TextStyle } from 'react-native';
import { colors, typography } from '@/constants/theme';

type Props = TextProps & {
  variant?: keyof typeof typography;
  color?: string;
  align?: TextStyle['textAlign'];
};

/** Every piece of text in the app goes through this, so it always uses a Figma text style. */
export function AppText({ variant = 'body', color = colors.ink, align, style, ...rest }: Props) {
  return <Text {...rest} style={[typography[variant], { color, textAlign: align }, style]} />;
}
