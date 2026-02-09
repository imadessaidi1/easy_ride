import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

export default function AuthStartScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AuthStart'>) {
  const [destination, setDestination] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connexion OTP</Text>
      <TextInput
        style={styles.input}
        placeholder="Email ou téléphone"
        value={destination}
        onChangeText={setDestination}
      />
      <Button title="Envoyer OTP" onPress={() => navigation.navigate('AuthVerify', { destination })} />
      <View style={styles.actions}>
        <Button title="Client" onPress={() => navigation.navigate('CustomerHome')} />
        <Button title="Driver" onPress={() => navigation.navigate('DriverHome')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 },
  actions: { marginTop: 12, flexDirection: 'row', gap: 12 }
});
