import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface OtpFooterProps {
  timerText?: string;
  buttonText?: string;
  onPress?: () => void;
}

const OtpFooter: React.FC<OtpFooterProps> = ({
  timerText = '00:30',
  buttonText = 'Confirm',
  onPress,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.timer}>
        Retry OTP in <Text style={styles.timerBold}>{timerText}</Text> Seconds
      </Text>

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OtpFooter;

const styles = StyleSheet.create({
  container: {
    marginTop: 19,
  },

  timer: {
    fontSize: 17,
    color: '#343333ff',
    marginBottom: 18,
  },

  timerBold: {
    color: '#7B4DFF',
    fontWeight: '700',
  },

  button: {
    backgroundColor: '#7B4DFF',
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '400',
  },
});
