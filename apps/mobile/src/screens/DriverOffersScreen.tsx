import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { useTranslation } from 'react-i18next';

export default function DriverOffersScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'DriverOffers'>) {
  const { t } = useTranslation(['driver', 'common']);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('driver:offersTitle')}</Text>
      <Text>{t('common:status.noOffers')}</Text>
      <Button title={t('common:actions.save')} onPress={() => navigation.navigate('DriverTrip')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
