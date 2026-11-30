import Text from "@/components/ui/text";
import { useColors } from "@/hooks/useColors";
import { StyleSheet, View } from "react-native";

export default function Index() {
  const colors = useColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text>Crazy page.</Text>
      <Text muted>This is some crazy muted text</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
