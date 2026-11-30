export type ThemeMode = {
  background: string,
  text: string,
  textMuted: string
}

export type Theme = {
    light: ThemeMode,
    dark: ThemeMode
};

export const defaultTheme: Theme = {
  light: {
   background: "#fff",
    text: "#000",
    textMuted: "#aba"
  },
  dark: {
    background: "#000",
    text: "#fff",
    textMuted: "#efe"
  }
};
