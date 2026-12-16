import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const grow = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(grow, { toValue: percent, duration: 500, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [percent, grow]);
  const width = grow.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] });
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={`${done} of ${total} sessions done`}
      accessibilityValue={{ min: 0, max: total, now: done }}
      style={styles.wrap}
    >
      <View style={styles.row}>
        <AppText variant="small">{`${done} of ${total} sessions done`}</AppText>
        <AppText variant="small" color={colors.muted}>{`${percent}%`}</AppText>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.line, overflow: 'hidden' },
  fill: { height: 8, borderRadius: 4, backgroundColor: colors.primary },
});
