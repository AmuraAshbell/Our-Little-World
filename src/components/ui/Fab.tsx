import { ReactNode } from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

import { colors, radius, shadow, size, typography } from "@/constants/theme";

type FabProps = {
  icon: ReactNode;
  label: string;
  extended?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Fab({ icon, label, extended, onPress, style }: FabProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={[
        styles.fab,
        extended ? styles.extended : styles.round,
        shadow.fab,
        style,
      ]}
    >
      {icon}
      {extended ? <Text style={styles.label}>{label}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    height: size.fab,
    minWidth: size.fab,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  round: { width: size.fab },
  extended: { paddingHorizontal: 24, gap: 10 },
  label: { ...typography.button, color: colors.onPrimary },
});
