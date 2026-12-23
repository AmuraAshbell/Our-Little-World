import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, fonts, radius, size, typography } from "@/constants/theme";

type ChipProps = {
  label: string;
  selected?: boolean;
  tone?: "surface" | "inset";
  onPress?: () => void;
};

export function Chip({
  label,
  selected,
  tone = "surface",
  onPress,
}: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      onPress={onPress}
      style={[
        styles.chip,
        tone === "inset" && styles.chipInset,
        selected && styles.chipSelected,
      ]}
    >
      <Text style={[typography.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

type BadgeProps = { label: string; strong?: boolean };

export function Badge({ label, strong }: BadgeProps) {
  return (
    <View style={[styles.badge, strong && styles.badgeStrong]}>
      <Text style={[typography.small, strong && styles.badgeStrongLabel]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: size.touchMin,
    paddingHorizontal: 18,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  chipInset: { backgroundColor: colors.surfaceInset },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.secondary,
  },
  labelSelected: { fontFamily: fonts.uiBold },
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: radius.badge,
    backgroundColor: colors.surfaceInset,
  },
  badgeStrong: { backgroundColor: colors.primary },
  badgeStrongLabel: { color: colors.onPrimary, fontFamily: fonts.uiBold },
});
