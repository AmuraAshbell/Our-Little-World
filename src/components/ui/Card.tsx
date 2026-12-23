import { ReactNode } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";

import { colors, radius, shadow } from "@/constants/theme";

type CardProps = {
  children: ReactNode;
  accent?: boolean;
  raised?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Card({ children, accent, raised, style }: CardProps) {
  return (
    <View
      style={[
        styles.card,
        accent && styles.accent,
        raised && styles.raised,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: 16,
  },
  accent: { backgroundColor: colors.secondary, borderWidth: 0 },
  raised: { borderWidth: 0, ...shadow.card },
});
