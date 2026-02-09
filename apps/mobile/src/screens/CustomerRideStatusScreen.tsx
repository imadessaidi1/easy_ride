import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function CustomerRideStatusScreen() {
  const { t } = useTranslation(['ride', 'common']);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('ride:rideStatus')}</Text>
      <Text>{t('ride:driverSearch')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
