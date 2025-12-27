import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BackButton from '../../components/BackButton';

import ReferralHeader from '../../components/ReferralHeader';
import ReferralInput from '../../components/ReferralInput';
import ReferralBonusInfo from '../../components/ReferralBonusInfo';

const ReferralCodeScreen = () => {
  return (
    <LinearGradient
      colors={['#FFFFFF', '#ccb4ebff']}
      start={{ x: 0.3, y: 0.4 }}
      end={{ x: 1.1, y: 0 }}
      style={styles.container}
    >
      <View style={{ marginTop: 8 }}>
        <BackButton />
      </View>

      <View style={styles.card}>
        <ReferralHeader title="Referral Code (optional)" />
        <ReferralInput placeholder="Paste code" />
        <ReferralBonusInfo />

        <Text style={styles.pointsText}>
          On Sign up you will get +20 points
        </Text>
      </View>
    </LinearGradient>
  );
};

export default ReferralCodeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  card: {
    marginTop: 13,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#B799FF',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  pointsText: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
});
