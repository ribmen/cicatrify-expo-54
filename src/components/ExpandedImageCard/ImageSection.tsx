import { ActivityIndicator, Image, StyleSheet, View } from "react-native"
import { useEffect, useMemo, useState } from "react"
import { BUILDER_FALLBACK_IMAGE_URL } from "@/src/constants/env"

interface ImageSectionProps {
  image: string;
}

export const ImageSection = ({image}: ImageSectionProps) => {
  const [isLoading, setIsLoading] = useState(true);

  const imageSource = useMemo(
    () => ({ uri: image || BUILDER_FALLBACK_IMAGE_URL }),
    [image]
  );

  useEffect(() => {
    setIsLoading(true);
  }, [image]);

  return (
    <View style={styles.container}>
      <Image
        source={imageSource}
        style={[styles.image, isLoading && styles.hiddenImage]}
        resizeMode="contain"
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />

      {isLoading ? (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 6,
    borderColor: '#f1f1f1',
    minHeight: 345,
    width: '100%',
    backgroundColor: '#C9C6D7',
    overflow: 'hidden',
    aspectRatio: 3 / 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  hiddenImage: {
    opacity: 0,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(201, 198, 215, 0.35)',
  },
});