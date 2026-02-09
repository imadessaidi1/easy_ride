import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CustomerRideStatusScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Statut de course</Text>
      <Text>Recherche d'un chauffeur...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
