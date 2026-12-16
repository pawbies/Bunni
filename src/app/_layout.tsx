import OnboardingProvider, { useOnboardingContext } from "@/context/onboarding";
import { useColors } from "@/hooks/useColors";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar, useColorScheme } from "react-native";

export default function RootLayout() {
  return (
    <OnboardingProvider>
      <Base />
    </OnboardingProvider>
  );
}

function Base() {
  const colors = useColors();
  const baseTheme = useColorScheme() === "dark" ? DarkTheme : DefaultTheme;
  const { onboardingCompleted } = useOnboardingContext();

  return (
    <>
      <ThemeProvider
        value={{
          ...baseTheme,
          colors: { ...baseTheme.colors, background: colors.background, text: colors.text }
        }}
      >
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={onboardingCompleted}>
            <Stack.Screen name="(tabs)" />
          </Stack.Protected>

          <Stack.Protected guard={!onboardingCompleted}>
            <Stack.Screen name="onboarding" />
          </Stack.Protected>
        </Stack>
      </ThemeProvider>
      <StatusBar barStyle="auto" />
    </>
  );
}