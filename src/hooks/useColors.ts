import { defaultTheme, ThemeMode } from "@/constants/themes";
import { useColorScheme } from "react-native";

export const useColors = (): ThemeMode => {
  const colorScheme = useColorScheme();

  if (colorScheme === "dark")
    return defaultTheme.dark;
  else
    return defaultTheme.light;
};