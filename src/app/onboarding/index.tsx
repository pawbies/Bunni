import BunniLogo from "@/components/onboarding/bunni-logo";
import Text from "@/components/ui/text";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const next = () => {
    router.push("/onboarding/features");
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Text style={styles.title}>
        Welcome to Bunni
      </Text>

      <BunniLogo />

      <Pressable
        onPress={next}
        style={styles.button}
      >
        <Text>See features</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 64,
    marginBottom: 64,
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    fontSize: 32,
    fontWeight: "bold"
  },
  button: {
    marginTop: 64,
    backgroundColor: "aqua",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16
  }
});