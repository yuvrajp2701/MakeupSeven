import React from 'react';
import { View, ImageBackground, StyleSheet } from 'react-native';
import { useDevice } from '../utils/useDevice';

interface Props {
  backgroundImage: any;
  children: React.ReactNode;
}

const AuthLayout = ({ backgroundImage, children }: Props) => {
  const { height, isTablet } = useDevice();

  const IMAGE_HEIGHT = isTablet ? height * 0.6 : height * 0.7;
  const CARD_TOP = isTablet ? height * 0.32 : height * 0.25;

  return (
    <View style={styles.container}>
      <ImageBackground
        source={backgroundImage}
        style={[styles.image, { height: IMAGE_HEIGHT }]}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
      </ImageBackground>

      <View style={[styles.cardWrapper, { top: CARD_TOP }]}>
        {children}
      </View>
    </View>
  );
};

export default AuthLayout;

/* ===================== STYLES ===================== */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8D9FF',
  },

  image: {
    width: '100%',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },

  cardWrapper: {
    position: 'absolute',
    width: '100%',
    alignItems: 'center',
  },
});
