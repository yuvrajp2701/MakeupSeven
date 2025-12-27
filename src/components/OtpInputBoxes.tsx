import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface Props {
  length?: number;
  onComplete?: (otp: string) => void;
}

const OtpInputBoxes: React.FC<Props> = ({ length = 4, onComplete }) => {
  const [otp, setOtp] = useState<string[]>(Array(length).fill(''));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const inputs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
    if (!/^\d*$/.test(text)) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }

    if (newOtp.join('').length === length) {
      onComplete?.(newOtp.join(''));
    }
  };

  return (
    <View style={styles.otpRow}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => (inputs.current[index] = ref!)}
          value={digit}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={(text) => handleChange(text, index)}
          onFocus={() => setActiveIndex(index)}
          onBlur={() => setActiveIndex(null)}
          style={[
            styles.otpBox,
            (activeIndex === index || digit) && styles.otpActive,
          ]}
        />
      ))}
    </View>
  );
};

export default OtpInputBoxes;

const styles = StyleSheet.create({
  otpRow: {
    flexDirection: 'row',
    gap: 7,
    marginBottom: 2,
  },

  otpBox: {
    width: 70,
    height: 67,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#DDD',
    backgroundColor: '#FFF',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
  },

  otpActive: {
    borderColor: '#7B4DFF',
  },
});
