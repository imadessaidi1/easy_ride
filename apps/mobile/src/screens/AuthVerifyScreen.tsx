import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { useTranslation } from 'react-i18next';

export default function AuthVerifyScreen({ route }: NativeStackScreenProps<RootStackParamList, 'AuthVerify'>) {
  const [code, setCode] = useState('');
  const { t } = useTranslation(['auth', 'common']);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('auth:verifyTitle')}</Text>
      <Text>{t('auth:sentTo', { destination: route.params.destination })}</Text>
      <TextInput style={styles.input} placeholder={t('auth:codeLabel')} value={code} onChangeText={setCode} />
      <Button title={t('common:actions.send')} onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 }
});
