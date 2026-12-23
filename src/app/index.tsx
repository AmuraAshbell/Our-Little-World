import { Heart } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, radius, size, space, typography } from "@/constants/theme";

// TEMP (Stage 2A): layar uji font, warna, dan ikon. Dibuang di Stage 3.
export default function FontCheckScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Heart size={32} color={colors.heading} strokeWidth={size.iconStroke} />
      <Text style={typography.hero}>Our Little World</Text>
      <Text style={typography.h2}>Memories</Text>
      <Text style={typography.body}>
        DM Sans regular: A little world made for two.
      </Text>
      <Text style={typography.label}>DM Sans medium: Email</Text>
      <Text style={typography.quote}>
        Playfair italic: I kept your smile in my pocket.
      </Text>
      <View style={styles.button}>
        <Text style={styles.buttonText}>Login</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: space.xl,
    gap: space.lg,
  },
  button: {
    height: size.buttonHeight,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    ...typography.button,
    color: colors.onPrimary,
  },
});
