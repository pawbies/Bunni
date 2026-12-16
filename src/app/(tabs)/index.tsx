import Hi from "@/components/home/hi";
import Text from "@/components/ui/text";
import { useOnboardingContext } from "@/context/onboarding";
import { useColors } from "@/hooks/useColors";
import { Image } from "expo-image";
import { Dimensions, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from "react-native-worklets";

const bunnyImage = require("@/assets/images/android-icon-foreground.png");

export default function HomeScreen() {
  const { width } = Dimensions.get("window");
  const colors = useColors();

  const { setOnboardingCompleted } = useOnboardingContext();

  const isSpinning = useSharedValue(false);
  const spinDegrees = useSharedValue(0);
  const animationStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${spinDegrees.value}deg` }],
    };
  });

  const spin = () => {
    if (isSpinning.value) return;
    isSpinning.value = true;
    spinDegrees.value = withTiming(spinDegrees.value + 360, {
      duration: 3000,
      easing: Easing.bezier(0.9, 0.65, 0, 1),
    }, () => {
      isSpinning.value = false; 
      spinDegrees.value = 0;
      scheduleOnRN(setOnboardingCompleted, false);
    })
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text>Crazy page.</Text>
      <Text muted>This is some crazy muted text</Text>

      <Animated.View style={[styles.spinBox, animationStyle]}>
        <Pressable style={styles.button} onPress={spin}>
          <Image
            source={bunnyImage}
            style={{ width: width * 0.3, height: width * 0.3 }}
          />
        </Pressable>
      </Animated.View>

      <Hi />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  spinBox: {
    marginTop: 40,
    marginBottom: 40
  },
  button: {
    padding: 10,
    backgroundColor: "#007AFF",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#000"
  }
});
