import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const DetailsScreen = ({ route, navigation }) => {
  const { name, age } = route?.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Details Screen</Text>

      <Text>Name: {name}</Text>
      <Text>Age: {age}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 22,
    marginBottom: 16,
  },
});
