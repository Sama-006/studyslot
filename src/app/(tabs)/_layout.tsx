import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { colors, fonts, shadows } from '@/constants/theme';

function Pill({ focused, children }: { focused: boolean; children: React.ReactNode }) {
  return (
    <View style={{ width: 56, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: focused ? colors.primarySoft : 'transparent' }}>
      {children}
    </View>
  );
}

// Two tabs, Home and Today, in a floating white bar (the Figma component SS/Nav bar).
export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16, marginTop: 2 },
        tabBarItemStyle: { paddingTop: 6, paddingBottom: 4 },
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: Math.max(insets.bottom, 16),
          height: 72,
          paddingBottom: 0,
          paddingTop: 0,
          borderRadius: 24,
          borderTopWidth: 0,
          backgroundColor: colors.surface,
          boxShadow: shadows.card,
          ...(Platform.OS === 'web' ? {} : { elevation: 6 }),
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{ title: 'StudySlot · Home', tabBarLabel: 'Home', tabBarIcon: ({ color, focused }) => <Pill focused={focused}><Icon name="home" size={22} color={color as string} /></Pill> }}
      />
      <Tabs.Screen
        name="today"
        options={{ title: 'StudySlot · Today', tabBarLabel: 'Today', tabBarIcon: ({ color, focused }) => <Pill focused={focused}><Icon name="calendar" size={22} color={color as string} /></Pill> }}
      />
    </Tabs>
  );
}
