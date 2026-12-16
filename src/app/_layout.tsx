import { Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, useFonts } from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MAX_WIDTH, colors } from '@/constants/theme';
import { StudyProvider, useStudy } from '@/store/StudyContext';

SplashScreen.preventAutoHideAsync();

function Routes() {
  const { ready } = useStudy();
  const [fontsLoaded] = useFonts({ Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold });
  const show = fontsLoaded && ready;
  useEffect(() => {
    if (show) SplashScreen.hideAsync();
  }, [show]);
  if (!show) return null;
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="index" options={{ title: 'StudySlot · Welcome' }} />
      <Stack.Screen name="(tabs)" options={{ title: 'StudySlot' }} />
      <Stack.Screen name="add-exam" options={{ title: 'StudySlot · Add exam' }} />
      <Stack.Screen name="study-time" options={{ title: 'StudySlot · Study time' }} />
      <Stack.Screen name="planning" options={{ title: 'StudySlot · Planning', animation: 'fade' }} />
      <Stack.Screen name="plan-ready" options={{ title: 'StudySlot · Plan ready', animation: 'fade' }} />
      <Stack.Screen name="session/[id]" options={{ title: 'StudySlot · Session' }} />
      <Stack.Screen name="missed/[id]" options={{ title: 'StudySlot · Missed session' }} />
      <Stack.Screen name="reschedule/[id]" options={{ title: 'StudySlot · Pick a new time' }} />
      <Stack.Screen name="moved" options={{ title: 'StudySlot · Session moved', animation: 'fade' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {/* The app is phone-sized: in a desktop browser it sits in the middle of the page. */}
      <View style={styles.outer}>
        <View style={styles.phone}>
          <StudyProvider>
            <Routes />
          </StudyProvider>
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, alignItems: 'center', backgroundColor: colors.line },
  phone: { flex: 1, width: '100%', maxWidth: MAX_WIDTH, backgroundColor: colors.background, overflow: 'hidden' },
});
