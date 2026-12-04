import { useColors } from "@/hooks/useColors";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar, useColorScheme } from "react-native";

export default function RootLayout() {
  const colors = useColors();
  const baseTheme = useColorScheme() === "dark" ? DarkTheme : DefaultTheme;

  return (
    <>
      <ThemeProvider
        value={{
          ...baseTheme,
          colors: { ...baseTheme.colors, background: colors.background, text: colors.text }
        }}
      >
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </ThemeProvider>
      <StatusBar barStyle="auto" />
    </>
  );
}
