import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SplashScreen = ({ navigation }: any) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.textBlack}>Makeup</Text>
      <Text style={styles.textPurple}>Seven</Text>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3D6FF',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  textBlack: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000',
  },
  textPurple: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#7A4DFF',
    marginLeft: 4,
  },
});
