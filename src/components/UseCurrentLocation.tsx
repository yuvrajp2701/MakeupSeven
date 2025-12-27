import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FontAwesome from '@react-native-vector-icons/fontawesome';

interface Props {
  onPress?: () => void;
}

const UseCurrentLocation: React.FC<Props> = ({ onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <FontAwesome name="crosshairs" size={18} color="#7B4DFF" />
      <Text style={styles.text}>Use your current location</Text>
    </TouchableOpacity>
  );
};

export default UseCurrentLocation;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  text: {
    fontSize: 17,
    color: '#7B4DFF',
    fontWeight: '600',
  },
});
