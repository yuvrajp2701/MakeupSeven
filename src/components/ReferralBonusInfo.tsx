import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ReferralBonusInfo = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>💡 Bonus:</Text>
      <Text style={styles.text}>
        Enter a referral code to get discount on your first order
      </Text>
    </View>
  );
};

export default ReferralBonusInfo;

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#7B4DFF',
    fontWeight: '600',
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
