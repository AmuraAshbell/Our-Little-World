import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

const TEMP_BACKGROUND = "#F8F1EA";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: TEMP_BACKGROUND },
        }}
      />
    </>
  );
}
