import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useTranslation } from 'react-i18next';
import { supportedLocales, type AppLocale } from '@easy-ride/i18n';
import { useAppLanguage } from '../i18n/useAppLanguage';

export default function SettingsScreen() {
  const { t } = useTranslation(['common']);
  const { language, setLanguage } = useAppLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('common:language.label')}</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={language}
          onValueChange={(value) => setLanguage(value as AppLocale)}
          style={styles.picker}
        >
          {supportedLocales.map((locale) => (
            <Picker.Item key={locale} label={t(`common:language.${locale}`)} value={locale} />
          ))}
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12 },
  title: { fontSize: 24, fontWeight: '600' },
  pickerWrapper: { borderWidth: 1, borderRadius: 8 },
  picker: { height: 48 }
});
