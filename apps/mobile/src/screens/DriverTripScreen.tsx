import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export default function DriverTripScreen() {
  const { t } = useTranslation(['driver']);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('driver:tripTitle')}</Text>
      <Text>{t('driver:tripFlow')}</Text>
      <Button title={t('driver:complete')} onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' }
});
