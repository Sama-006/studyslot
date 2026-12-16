// 00 Welcome
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/AppText';
import { BottomBar, Screen } from '@/components/Screen';
import { Button } from '@/components/Button';
import { Float } from '@/components/Float';
import { HeroArt } from '@/components/HeroArt';
import { colors } from '@/constants/theme';
import { useStudy } from '@/store/StudyContext';
import { usePageTitle } from '@/utils/usePageTitle';

export default function Welcome() {
  usePageTitle('StudySlot · Welcome');
  const { startFresh, loadDemo } = useStudy();
  return (
    <Screen
      scroll={false}
      contentStyle={styles.center}
      footer={
        <BottomBar>
          <Button
            label="Get started"
            onPress={() => {
              startFresh();
              router.replace('/home');
            }}
          />
          <Button
            kind="link"
            label="I already have an account"
            onPress={() => {
              loadDemo();
              router.replace('/home');
            }}
          />
        </BottomBar>
      }
    >
      <Float>
        <HeroArt />
      </Float>
      <View style={styles.text}>
        <AppText variant="title" align="center" accessibilityRole="header">
          Plan it. Start it. Finish it.
        </AppText>
        <AppText variant="body" align="center" color={colors.muted}>
          StudySlot turns your exam dates into a daily plan, and rebuilds it when life gets in the way.
        </AppText>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center', gap: 24, paddingHorizontal: 24 },
  text: { gap: 10 },
});
