import React, { useEffect, useState } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useDevice } from '../utils/useDevice';

interface Props {
  images: any[];
}

const AuthImageCarousel: React.FC<Props> = ({ images }) => {
  const { height, isTablet } = useDevice();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const imageHeight = isTablet ? height * 0.63 : height * 0.73;

  return (
    <ImageBackground
      source={images[index]}
      style={[styles.image, { height: imageHeight }]}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
    </ImageBackground>
  );
};

export default AuthImageCarousel;

const styles = StyleSheet.create({
  image: {
    width: '100%',
    alignSelf: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
});
