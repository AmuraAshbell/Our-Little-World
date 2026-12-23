import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

import { colors, typography } from "@/constants/theme";

import { Button } from "./Button";

type StateViewProps = {
  icon: ReactNode;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
};

export function StateView({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
}: StateViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>{icon}</View>
      <Text accessibilityRole="header" style={[typography.h2, styles.title]}>
        {title}
      </Text>
      <Text style={[typography.body, styles.message]}>{message}</Text>
      {actionLabel ? (
        <Button label={actionLabel} onPress={onAction} style={styles.button} />
      ) : null}
      {secondaryLabel ? (
        <Button
          label={secondaryLabel}
          variant="secondary"
          onPress={onSecondary}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 14, paddingHorizontal: 40 },
  iconCircle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: colors.secondary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 11,
    borderColor: "rgba(235, 207, 210, 0.45)",
  },
  title: { textAlign: "center", marginTop: 16 },
  message: { textAlign: "center", maxWidth: 270 },
  button: { minWidth: 240 },
});
