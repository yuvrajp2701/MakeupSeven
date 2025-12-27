import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import BackButton from './BackButton';

interface Props {
  title: string;
}

const LocationHeader: React.FC<Props> = ({ title }) => {
  return (
    <View style={styles.container}>
      <BackButton />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default LocationHeader;

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '400',
    marginTop: 13,
    marginBottom: 10,
  },
});
