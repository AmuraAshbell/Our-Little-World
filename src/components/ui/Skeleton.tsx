import { useEffect, useRef } from "react";
import { Animated, Platform, StyleProp, ViewStyle } from "react-native";

import { colors } from "@/constants/theme";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type SkeletonProps = {
  width?: number | `${number}%`;
  height?: number;
  rounded?: number;
  tint?: string;
  style?: StyleProp<ViewStyle>;
};

export function Skeleton({
  width = "100%",
  height = 16,
  rounded = 8,
  tint = colors.skeleton,
  style,
}: SkeletonProps) {
  const opacity = useRef(new Animated.Value(1)).current;
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      opacity.setValue(1);
      return undefined;
    }

    const useNativeDriver = Platform.OS !== "web";
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.55,
          duration: 800,
          useNativeDriver,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver,
        }),
      ]),
    );
    loop.start();

    return () => loop.stop();
  }, [opacity, reducedMotion]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: rounded,
          backgroundColor: tint,
          opacity,
        },
        style,
      ]}
    />
  );
}
