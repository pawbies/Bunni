import BunniLogo from "@/components/onboarding/bunni-logo";
import Text from "@/components/ui/text";
import { useOnboardingContext } from "@/context/onboarding";
import { Alert, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function FeaturesScreen() {
  const { setOnboardingCompleted } = useOnboardingContext();
  const insets = useSafeAreaInsets();

  const notImplementedYet = () => {
    Alert.alert("Not implemented yet.", "This will work soon.")
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <Text style={styles.title}>
        Why choose Bunni
      </Text>

      <BunniLogo />

      <View style={styles.buttonContainer}>
        <Pressable
          onPress={notImplementedYet}
          style={[styles.button, styles.signInButton]}
        >
          <Text style={styles.buttonText}>Sign back in</Text>
        </Pressable>

        <Pressable
          onPress={notImplementedYet}
          style={[styles.button, styles.signUpButton]}
        >
          <Text style={styles.buttonText}>Create an account</Text>
        </Pressable>

        <Pressable
          onPress={() => setOnboardingCompleted(true)}
          style={[styles.button, styles.guestButton]}
        >
          <Text style={styles.buttonText}>Continue as guest</Text>
        </Pressable>
      </View>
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
  buttonContainer: {
    paddingHorizontal: 15,
    display: "flex",
    gap: 12,
    alignSelf: "stretch",
  },
  button: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "bold"
  },
  signInButton: {
    backgroundColor: "lightgreen"
  },
  signUpButton: {
    backgroundColor: "lightblue"
  },
  guestButton: {
    backgroundColor: "gray"
  }
});