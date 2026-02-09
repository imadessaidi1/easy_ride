import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { useTranslation } from 'react-i18next';
import { formatCurrency } from '@easy-ride/i18n';

export default function CustomerHomeScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'CustomerHome'>) {
  const { t } = useTranslation(['ride', 'common']);
  const priceLabel = t('ride:priceLabel', { price: formatCurrency(18.5) });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('ride:customerTitle')}</Text>
      <TextInput style={styles.input} placeholder={t('ride:pickupPlaceholder')} />
      <TextInput style={styles.input} placeholder={t('ride:dropoffPlaceholder')} />
      <Button title={t('common:actions.requestRide')} onPress={() => navigation.navigate('CustomerRideStatus')} />
      <Text>{priceLabel}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  input: { borderWidth: 1, padding: 12, borderRadius: 8 }
});
