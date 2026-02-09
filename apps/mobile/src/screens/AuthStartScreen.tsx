import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { useTranslation } from 'react-i18next';

export default function AuthStartScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'AuthStart'>) {
  const [destination, setDestination] = useState('');
  const { t } = useTranslation(['auth', 'common']);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('auth:title')}</Text>
      <TextInput
        style={styles.input}
        placeholder={t('auth:destinationLabel')}
        value={destination}
        onChangeText={setDestination}
      />
      <Button title={t('common:actions.send')} onPress={() => navigation.navigate('AuthVerify', { destination })} />
      <View style={styles.actions}>
        <Button title={t('auth:customer')} onPress={() => navigation.navigate('CustomerHome')} />
        <Button title={t('auth:driver')} onPress={() => navigation.navigate('DriverHome')} />
        <Button title={t('auth:settings')} onPress={() => navigation.navigate('Settings')} />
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
