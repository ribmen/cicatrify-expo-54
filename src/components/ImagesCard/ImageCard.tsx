import * as React from 'react';
import {
  ActivityIndicator,
  Animated,
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import ImageCardIcon from './ImageCardIcon';

interface ImageCardProps {
  imageUrl: string;
  imageId: string;
  onPress: () => void;
  loading?: boolean;
}

const ImageCard: React.FC<ImageCardProps> = ({ imageUrl, onPress, loading = false }) => {
  const pulse = React.useRef(new Animated.Value(0)).current;
  const [imageLoaded, setImageLoaded] = React.useState(!imageUrl);
  const [imageFailed, setImageFailed] = React.useState(false);

  React.useEffect(() => {
    setImageLoaded(!imageUrl);
    setImageFailed(false);

    if (!loading) {
      pulse.stopAnimation();
      pulse.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [loading, imageUrl, pulse]);

  const showLoadingOverlay = Boolean(imageUrl) && (!imageLoaded || loading);

  const overlayOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.35, 0.7],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPress} disabled={showLoadingOverlay} activeOpacity={0.85}>
        { imageUrl && !imageFailed ?
            <Image 
              source={{uri: imageUrl }} 
              style={styles.image} 
              resizeMode='cover'
              onLoad={() => setImageLoaded(true)}
              onLoadEnd={() => setImageLoaded(true)}
              onError={() => {
                setImageLoaded(true);
                setImageFailed(true);
              }} />
          : 
            <ImageCardIcon />
        }  
        {showLoadingOverlay && (
          <Animated.View style={[styles.loadingOverlay, { opacity: overlayOpacity }]}>
            <ActivityIndicator size="small" color="#FFFFFF" />
          </Animated.View>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    aspectRatio: 1,
    borderRadius: 8,
    backgroundColor: '#C9C6D7',
    paddingHorizontal: 10,
    width: 96,
    height: 96,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    aspectRatio: 1,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(29, 26, 38, 0.35)',
  },
});

export default ImageCard;
