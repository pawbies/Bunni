import Text from "@/components/ui/text";
import { useOnboardingContext } from "@/context/onboarding";
import { Pressable, StyleSheet, View } from "react-native";

export default function WelcomeScreen() {
  const { setOnboardingCompleted } = useOnboardingContext();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Haiiiiii :3
      </Text>

      <Pressable
        onPress={() => setOnboardingCompleted(true)}
        style={styles.button}
      >
        <Text>Log me in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold"
  }, button: {
    marginTop: 64,
    backgroundColor: "aqua",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16
  }
});