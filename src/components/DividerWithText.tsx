import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DividerWithTextProps {
  text?: string;
  color?: string;
  lineColor?: string;
  fontSize?: number;
  marginVertical?: number;
}

const DividerWithText: React.FC<DividerWithTextProps> = ({
  text = 'Or',
  color = '#888888d5',
  lineColor = '#8f8f8f4c',
  fontSize = 16,
  marginVertical = 10,
}) => {
  return (
    <View style={[styles.container, { marginVertical }]}>
      <View style={[styles.line, { backgroundColor: lineColor }]} />
      <Text style={[styles.text, { color, fontSize }]}>{text}</Text>
      <View style={[styles.line, { backgroundColor: lineColor }]} />
    </View>
  );
};

export default DividerWithText;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',          // ✅ important
    alignSelf: 'stretch',   // ✅ important
  },
  line: {
    flex: 1,
    height: 1.2,            // slightly thicker
    backgroundColor: '#ccc',
  },
  text: {
    marginHorizontal: 12,
    fontWeight: '600',
  },
});
