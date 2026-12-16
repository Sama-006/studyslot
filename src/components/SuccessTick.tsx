import { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { Icon } from './Icon';

/** Pops in once when something worked (the Figma SS/Success tick: Start, then Done). */
export function SuccessTick() {
  const pop = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.sequence([
      Animated.delay(350),
      Animated.spring(pop, { toValue: 1, friction: 5, tension: 120, useNativeDriver: Platform.OS !== 'web' }),
    ]).start();
  }, [pop]);
  const scale = pop.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });
  return (
    <View style={styles.halo} accessibilityLabel="Success" accessibilityRole="image">
      <Animated.View style={[styles.disc, { opacity: pop, transform: [{ scale }] }]}>
        <Icon name="check" size={34} color={colors.surface} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  halo: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.successSoft, alignItems: 'center', justifyContent: 'center' },
  disc: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' },
});
