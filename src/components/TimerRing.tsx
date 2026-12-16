import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { colors } from '@/constants/theme';
import { AppText } from './AppText';

const SIZE = 240;
const STROKE = 12;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

type Props = { remaining: number; total: number; paused: boolean; onToggle: () => void };

const clock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/** The countdown ring. Tap it to pause or continue (Running and Paused, like the Figma component). */
export function TimerRing({ remaining, total, paused, onToggle }: Props) {
  const progress = total === 0 ? 0 : remaining / total;
  const finished = remaining <= 0;
  const caption = finished ? 'done' : paused ? 'paused' : 'remaining';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Timer, ${clock(remaining)} ${caption}. ${finished ? '' : paused ? 'Tap to continue.' : 'Tap to pause.'}`}
      onPress={onToggle}
      disabled={finished}
      style={styles.wrap}
    >
      <Svg width={SIZE} height={SIZE}>
        <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={colors.primarySoft} strokeWidth={STROKE} fill="none" />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={R}
          stroke={paused ? colors.disabledText : colors.primary}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={`${C} ${C}`}
          strokeDashoffset={C * (1 - progress)}
          fill="none"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={styles.center} pointerEvents="none">
        <AppText variant="display">{clock(remaining)}</AppText>
        <AppText variant="small" color={colors.muted}>
          {caption}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { width: SIZE, height: SIZE, alignSelf: 'center' },
  center: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', gap: 2 },
});
