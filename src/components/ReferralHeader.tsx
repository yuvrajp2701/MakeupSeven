import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import FontAwesome from '@react-native-vector-icons/fontawesome';

interface Props {
  title: string;
}

const ReferralHeader: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.container}>
      <FontAwesome name="gift" size={20} color="#7B4DFF" />
      <Text style={styles.text}>{title}</Text>
    </View>
  );
};

export default ReferralHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 2,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 10,
    color: '#1F1F1F',
  },
});
