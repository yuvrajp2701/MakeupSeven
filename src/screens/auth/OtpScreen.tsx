import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from '@react-native-vector-icons/fontawesome';
import BrandLogo from '../../components/BrandLogo';
import OtpInputBoxes from '../../components/OtpInputBoxes';
import AuthHeader from '../../components/AuthHeader';
import OtpFooter from '../../components/OtpFooter';
import BackButton from '../../components/BackButton';

const OtpScreen = () => {
  const navigation = useNavigation();

  return (
    <LinearGradient
      colors={['#FFFFFF', '#ccb4ebff']}
      start={{ x: 0.3, y: 0.4 }}
      end={{ x: 1.1, y: 0 }}
      style={styles.container}
    >
     <BackButton />

      <BrandLogo size={40} align="left" />

      <AuthHeader
        title="OTP Verification"
        subtitle="We’ve sent an OTP to +91 XXXXXXX3211"
      />


      <OtpInputBoxes onComplete={(otp) => console.log('OTP:', otp)} />
      <OtpFooter
        timerText="00:30"
        buttonText="Confirm"
        onPress={() => navigation.navigate('Location')}
      />

    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },

  backBtn: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#C4AAFF66',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
});


export default OtpScreen;
