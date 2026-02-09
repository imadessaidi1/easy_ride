import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

export default function CustomerHomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'CustomerHome'>) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demande de course</Text>
      <TextInput style={styles.input} placeholder="Pickup" />
      <TextInput style={styles.input} placeholder="Dropoff" />
      <Button title="Request ride" onPress={() => navigation.navigate('CustomerRideStatus')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 }
});
