import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Image } from 'react-native';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import GoogleIcon from '../../assets/icons/GoogleIcon.png';

interface Props {
  isTablet?: boolean;
  onGooglePress?: () => void;
  onApplePress?: () => void;
}

const SocialAuthButtons: React.FC<Props> = ({
  isTablet = false,
  onGooglePress,
  onApplePress,
}) => {
  return (
    <View style={styles.container}>
      {/* Google */}
      <TouchableOpacity
        style={[styles.socialBtn, isTablet && { paddingVertical: 18 }]}
        onPress={onGooglePress}
        activeOpacity={0.8}
      >
        <Image
          source={GoogleIcon}
          style={{ width: 25, height: 25, marginRight: 10 }}
        />
        <Text style={[styles.socialText, isTablet && { fontSize: 22 }]}>
          Sign up with Google
        </Text>
      </TouchableOpacity>

      {/* Apple */}
      <TouchableOpacity
        style={[styles.socialBtn, isTablet && { paddingVertical: 18 }]}
        onPress={onApplePress}
        activeOpacity={0.8}
      >
        <FontAwesome
          name="apple"
          size={isTablet ? 30 : 24}
          color="#000"
          style={styles.icon}
        />
        <Text style={[styles.socialText, isTablet && { fontSize: 22 }]}>
          Sign up with Apple
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SocialAuthButtons;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },

  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 16,
  },

  socialText: {
    fontSize: 18,
    fontWeight: '500',
  },

  icon: {
    marginRight: 10,
  },
});
