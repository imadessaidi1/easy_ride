import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DriverTripScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Course en cours</Text>
      <Text>Arrivée -> Démarrer -> Terminer</Text>
      <Button title="Terminer" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
