import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  console.log('🚀 Dummy App Running Successfully');
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🚀 Dummy App Running Successfully</Text>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#07305aff',
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: '#dc1a1aff',
  },
});
