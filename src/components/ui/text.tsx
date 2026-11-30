import { useColors } from "@/hooks/useColors";
import { Text as RNText, TextProps as RNTextProps } from "react-native";

type TextProps = RNTextProps & {
  muted?: boolean;
}

export default function Text({ muted = false, style, ...props }: TextProps) {
  const colors = useColors();

  return (
    <RNText
      {...props}
        style={[{ color: muted ? colors.textMuted : colors.text }, style]}
    />
  );
}