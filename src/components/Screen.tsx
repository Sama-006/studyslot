import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { TAP, colors, shadows } from '@/constants/theme';
import { AppText } from './AppText';
import { ScreenFade } from './FadeIn';
import { Icon } from './Icon';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/home');
}

/** Header: a round Back button, the screen title and a spacer, like the Figma component SS/Header. */
function Header({ title, showBack }: { title: string; showBack: boolean }) {
  return (
    <View style={styles.header}>
      {showBack ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={goBack} style={styles.back}>
          <Icon name="chevron-left" size={22} color={colors.ink} />
        </Pressable>
      ) : (
        <View style={styles.spacer} />
      )}
      <AppText variant="heading" align="center" style={styles.title} accessibilityRole="header">
        {title}
      </AppText>
      <View style={styles.spacer} />
    </View>
  );
}

/** The white bar at the bottom that keeps the main button within reach of the thumb. */
export function BottomBar({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return <View style={[styles.bottom, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>{children}</View>;
}

type Props = {
  title?: string;
  showBack?: boolean;
  footer?: ReactNode;
  tab?: boolean; // the screen has the floating tab bar, so leave room under the content
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
};

export function Screen({ title, showBack = true, footer, tab = false, scroll = true, contentStyle, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {title !== undefined ? <Header title={title} showBack={showBack} /> : null}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScreenFade style={styles.flex}>
        {scroll ? (
          <ScrollView
            style={styles.flex}
            contentContainerStyle={[styles.content, { paddingBottom: tab ? 128 : footer ? 24 : 24 + insets.bottom }, contentStyle]}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, styles.content, contentStyle]}>{children}</View>
        )}
        </ScreenFade>
        {footer}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 14 },
  header: { height: 56, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 8 },
  back: {
    width: TAP,
    height: TAP,
    borderRadius: TAP / 2,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: { width: TAP, height: TAP },
  title: { flex: 1 },
  bottom: { backgroundColor: colors.surface, paddingTop: 16, paddingHorizontal: 16, gap: 6, boxShadow: shadows.up },
});
