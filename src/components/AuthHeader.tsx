import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

const AuthHeader: React.FC<AuthHeaderProps> = ({ title, subtitle }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

export default AuthHeader;

const styles = StyleSheet.create({
  container: {
    marginTop: 67,
    marginBottom: 13,
  },

  title: {
    fontSize: 25,
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 17,
    color: '#343333ff',
    marginTop: 4,
  },
});
