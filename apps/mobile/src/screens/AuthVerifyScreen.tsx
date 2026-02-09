import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

export default function AuthVerifyScreen({ route }: NativeStackScreenProps<RootStackParamList, 'AuthVerify'>) {
  const [code, setCode] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vérification OTP</Text>
      <Text>Envoyé à {route.params.destination}</Text>
      <TextInput style={styles.input} placeholder="Code" value={code} onChangeText={setCode} />
      <Button title="Vérifier" onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 }
});
