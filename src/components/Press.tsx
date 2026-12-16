import { useRef } from 'react';
import { Animated, Platform, Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';

type Props = PressableProps & { containerStyle?: StyleProp<ViewStyle>; scaleTo?: number };

/** A Pressable that shrinks a little while it is pressed and springs back: every tap gets an answer. */
export function Press({ containerStyle, scaleTo = 0.97, onPressIn, onPressOut, ...rest }: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = (value: number) =>
    Animated.spring(scale, { toValue: value, speed: 40, bounciness: 4, useNativeDriver: Platform.OS !== 'web' }).start();
  return (
    <Animated.View style={[containerStyle, { transform: [{ scale }] }]}>
      <Pressable
        {...rest}
        onPressIn={(e) => {
          to(scaleTo);
          onPressIn?.(e);
        }}
        onPressOut={(e) => {
          to(1);
          onPressOut?.(e);
        }}
      />
    </Animated.View>
  );
}
