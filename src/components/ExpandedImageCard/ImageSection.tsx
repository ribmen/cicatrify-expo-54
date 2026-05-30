import { Image, StyleSheet, View } from "react-native"
import { BUILDER_FALLBACK_IMAGE_URL } from "@/src/constants/env"

interface ImageSectionProps {
  image: string;
}

export const ImageSection = ({image}: ImageSectionProps) => {
  return (
    <View style={styles.container}>
      {
        image ?
          <Image 
            source={{uri: image}}
            style={styles.image}
            resizeMode="contain"
          />
        : 
          <Image
            source={{uri: BUILDER_FALLBACK_IMAGE_URL}}
            style={styles.image}
            resizeMode="contain"
          />
      }
      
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
});