import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

export default function DriverOffersScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'DriverOffers'>) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Offres</Text>
      <Text>Aucune offre active.</Text>
      <Button title="Simuler accept" onPress={() => navigation.navigate('DriverTrip')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
