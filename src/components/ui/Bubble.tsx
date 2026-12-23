import { StyleSheet, Text, View } from "react-native";

import { colors, radius, typography } from "@/constants/theme";

type BubbleProps = {
  me?: boolean;
  text: string;
  time?: string;
};

export function Bubble({ me, text, time }: BubbleProps) {
  return (
    <View
      style={[styles.wrapper, { alignItems: me ? "flex-end" : "flex-start" }]}
    >
      <View style={[styles.bubble, me ? styles.bubbleMe : styles.bubbleThem]}>
        <Text style={[typography.body, styles.text]}>{text}</Text>
      </View>
      {time ? (
        <Text style={[typography.small, styles.time]}>{time}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 4 },
  bubble: { maxWidth: 264, paddingVertical: 12, paddingHorizontal: 14 },
  bubbleThem: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    borderBottomRightRadius: radius.card,
    borderBottomLeftRadius: 6,
  },
  bubbleMe: {
    backgroundColor: colors.secondary,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    borderBottomLeftRadius: radius.card,
    borderBottomRightRadius: 6,
  },
  text: { lineHeight: 23 },
  time: { color: colors.textMuted },
});
