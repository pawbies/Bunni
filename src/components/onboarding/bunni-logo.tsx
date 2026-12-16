import { Image } from "expo-image";
import { Pressable, StyleSheet, useWindowDimensions } from "react-native";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";

const logo = require("@/assets/images/android-icon-foreground.png");

export default function BunniLogo() {
  const { width: screenWidth } = useWindowDimensions();

  const logoLength = screenWidth * 0.45;

  const jumpHeight = useSharedValue(0);
  const isJumping = useSharedValue(false);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: jumpHeight.value }]
    }
  });

  const jump = () => {
    if (isJumping.value) return;
    isJumping.value = true;
    jumpHeight.value = withSequence(
      withTiming(-40, { duration: 180, easing: Easing.out(Easing.quad) }),
      withSpring(0, { damping: 16, stiffness: 300 }, () => {
        isJumping.value = false
      })
    );
  };

  return (
    <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Pressable
          onPress={jump}
        >
          <Image
            source={logo}
            style={[styles.logo, { width: logoLength, height: logoLength }]}
          />
        </Pressable>
      </Animated.View>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    marginTop: 32,
  },
  logo: {
    aspectRatio: 1,
  }
});