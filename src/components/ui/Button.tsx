import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

import { colors, radius, size, typography } from "@/constants/theme";

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "outline";
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  block?: boolean;
  style?: StyleProp<ViewStyle>;
};

const variants = {
  primary: {
    container: { backgroundColor: colors.primary },
    text: colors.onPrimary,
  },
  secondary: {
    container: { backgroundColor: colors.secondary },
    text: colors.onSecondary,
  },
  outline: {
    container: { borderWidth: 1.5, borderColor: colors.heading },
    text: colors.heading,
  },
} as const;

export function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
  loading,
  loadingLabel = "Please wait…",
  block,
  style,
}: ButtonProps) {
  const inactive = disabled || loading;
  const v = variants[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive, busy: !!loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        v.container,
        block && styles.block,
        disabled && !loading && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? <ActivityIndicator size="small" color={v.text} /> : null}
      <Text style={[typography.button, { color: v.text }]}>
        {loading ? loadingLabel : label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: size.buttonHeight,
    minWidth: size.touchMin,
    paddingHorizontal: 28,
    borderRadius: radius.pill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  block: { alignSelf: "stretch" },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.85 },
});
