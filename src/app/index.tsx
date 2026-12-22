import { StyleSheet, Text, View } from "react-native";

export default function TempScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Our Little World</Text>
      <Text style={styles.note}>Stage 1 — layar sementara</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F1EA",
  },
  title: {
    fontSize: 28,
    color: "#875968",
  },
  note: {
    marginTop: 8,
    fontSize: 14,
    color: "#55464A",
  },
});
