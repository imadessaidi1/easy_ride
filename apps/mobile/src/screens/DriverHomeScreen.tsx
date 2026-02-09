import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

export default function DriverHomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'DriverHome'>) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Driver - Online/Offline</Text>
      <Button title="Passer Online" onPress={() => navigation.navigate('DriverOffers')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
