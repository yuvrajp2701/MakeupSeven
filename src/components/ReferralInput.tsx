import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface Props {
  placeholder?: string;
}

const ReferralInput: React.FC<Props> = ({ placeholder }) => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#9A9A9A"
        style={styles.input}
      />
    </View>
  );
};

export default ReferralInput;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1.5,
    borderColor: '#B799FF',
    borderRadius: 12,
    paddingHorizontal: 17,
    height: 57,
    justifyContent: 'center',
    marginBottom: 12,
  },
  input: {
    fontSize: 18,
    color: '#333',
  },
});
