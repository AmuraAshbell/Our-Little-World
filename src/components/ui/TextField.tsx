import { CircleAlert } from "lucide-react-native";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

import { colors, radius, size, typography } from "@/constants/theme";

type TextFieldProps = TextInputProps & {
  label: string;
  optional?: boolean;
  error?: string;
};

export function TextField({
  label,
  optional,
  error,
  multiline,
  style,
  ...rest
}: TextFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={typography.label}>
        {label}
        {optional ? <Text style={styles.optional}> (optional)</Text> : null}
      </Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.placeholder}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.textarea,
          !!error && styles.inputError,
          style,
        ]}
        {...rest}
      />
      {error ? (
        <View accessibilityRole="alert" style={styles.errorRow}>
          <CircleAlert
            size={16}
            color={colors.error}
            strokeWidth={size.iconStroke}
          />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 8 },
  optional: { fontFamily: typography.body.fontFamily, color: colors.textMuted },
  input: {
    height: size.inputHeight,
    paddingHorizontal: 16,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.input,
    backgroundColor: colors.surfaceInset,
    color: colors.text,
    fontFamily: typography.body.fontFamily,
    fontSize: 16,
  },
  textarea: {
    height: undefined,
    minHeight: 96,
    paddingTop: 14,
    paddingBottom: 14,
    textAlignVertical: "top",
  },
  inputError: { borderColor: colors.error },
  errorRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  errorText: { ...typography.caption, color: colors.errorText, flexShrink: 1 },
});
