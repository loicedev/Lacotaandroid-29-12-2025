import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>LA COTA : ENFIN CONNECTÉ ! 🇨🇮</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#8B4789', justifyContent: 'center', alignItems: 'center' },
  text: { color: 'white', fontSize: 24, fontWeight: 'bold' }
});