import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface PhoneNumberInputProps {
  isTablet?: boolean;
  label?: string;
  countryCode?: string;
  placeholder?: string;
  onSubmit?: () => void;
}

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  isTablet = false,
  label = 'Enter mobile number',
  countryCode = '+91',
  placeholder = 'Mobile number',
  onSubmit,
}) => {
  return (
    <>
      <Text style={[styles.label, isTablet && { fontSize: 28 }]}>
        {label}
      </Text>

      <View style={styles.phoneRow}>
        <View style={[styles.codeBox, isTablet && { paddingVertical: 15 }]}>
          <Text style={[styles.codeText, isTablet && { fontSize: 24 }]}>
            {countryCode}
          </Text>
        </View>

        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#22222279"
          keyboardType="number-pad"
          style={[styles.input, isTablet && { fontSize: 22, paddingVertical: 18 }]}
        />
      </View>

      <TouchableOpacity
        style={[styles.otpBtn, isTablet && { paddingVertical: 15 }]}
        onPress={onSubmit}
        activeOpacity={0.85}
      >
        <Text style={[styles.otpText, isTablet && { fontSize: 26 }]}>
          Get OTP
        </Text>
      </TouchableOpacity>
    </>
  );
};

export default PhoneNumberInput;

const styles = StyleSheet.create({
  label: {
    fontSize: 24,
    fontWeight: '800',
    color: '#000',
    marginBottom: 7,
    marginTop: 15,
  },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  codeBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginRight: 10,
    alignItems: 'center',
  },

  codeText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#7B4DFF',
    borderRadius: 13,
    paddingVertical: 11,
    paddingLeft: 16,
    paddingRight: 12,
    fontSize: 17,
  },

  otpBtn: {
    backgroundColor: '#7B4DFF',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 4,
  },

  otpText: {
    color: '#fff',
    fontWeight: '400',
    fontSize: 21,
  },
});
