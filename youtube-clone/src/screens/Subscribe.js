import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Subscribe = () => {
  return (
    <View style={styles.root}>
      <Text style={styles.text}>Mes abonnements</Text>
    </View>
  );
};

export default Subscribe;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 22,
  },
});