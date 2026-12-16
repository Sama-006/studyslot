import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Platform, type StyleProp, type ViewStyle } from 'react-native';

/** True when the person asked their device for less motion: then nothing moves. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((v) => alive && setReduced(v))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (v) => setReduced(v));
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);
  return reduced;
}

type Props = {
  children: ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
};

function useEnter(delay: number, duration: number) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(0)).current;
  const play = useCallback(() => {
    if (reduced) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [reduced, progress, duration, delay]);
  return { progress, play };
}

function box(progress: Animated.Value, distance: number) {
  return {
    opacity: progress,
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] }) }],
  };
}

/** Fades and slides its content in when it first appears (used for cards and banners). */
export function FadeIn({ children, delay = 0, distance = 12, duration = 320, style }: Props) {
  const { progress, play } = useEnter(delay, duration);
  useEffect(() => {
    play();
  }, [play]);
  return <Animated.View style={[style, box(progress, distance)]}>{children}</Animated.View>;
}

/** Same, but it plays again every time the screen comes to the front (also when you switch tabs). */
export function ScreenFade({ children, style }: Omit<Props, 'delay' | 'distance' | 'duration'>) {
  const { progress, play } = useEnter(0, 300);
  useFocusEffect(
    useCallback(() => {
      play();
    }, [play]),
  );
  return <Animated.View style={[style, box(progress, 16)]}>{children}</Animated.View>;
}
