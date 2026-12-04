import Text from "@/components/ui/text";
import { useColors } from "@/hooks/useColors";
import { Image } from "expo-image";
import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";

export default function OtherScreen() {
  const colors = useColors();
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(false);
  const [reloadCounter, setReloadCounter] = useState(0);
  const [error, setError] = useState<string | null>(null);
  
  const imageLength = Math.round(width * 0.95);
  const imageUrl = `https://place.dog/${imageLength}/${imageLength}?reload=${reloadCounter}`;

  const reload = () => {
    setReloadCounter((c) => c + 1);
    setError(null);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
    
      <View style={[
        styles.imageWrapper,
        { width: imageLength, height: imageLength },
        !loading && !error && styles.imageWrapperShadow
      ]}>
        <Image
          source={imageUrl}
          key={reloadCounter}
          style={styles.image}
          cachePolicy="none"
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          onError={() => setError("Couldn't load image :(")}
        />

        {loading &&
          <ActivityIndicator color={colors.text} size="large" />
        }

        {error &&
          <Text style={styles.errorText}>{error}</Text>
        }
      </View>

      <Text>This is a cool dog</Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={reload}
      >
        <Text style={styles.buttonText}>
          Reload image
        </Text>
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
  imageWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 32
  },
  imageWrapperShadow: {
    boxShadow: [{
      offsetX: 15,
      offsetY: 15,
      blurRadius: 15,
      color: "#998899"
    }]
  },
  image: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 8
  },
  errorText: {
    transform: [{rotate: "315deg"}],
    fontWeight: "bold",
    fontSize: 32,
    color: "#f00"
  },
  button: {
    marginTop: 32,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: "#4747ff",
    borderRadius: 32
  },
  buttonPressed: {
    backgroundColor: "#3030cc",
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontStyle: "italic",
    fontWeight: "bold"
  }
});
