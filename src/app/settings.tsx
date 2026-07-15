import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{t('back')}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('settings_header')}</Text>
        <View style={{ width: 60 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>{t('choose_language')}</Text>
        
        {/* Bouton Français */}
        <TouchableOpacity 
          style={[styles.langButton, language === 'fr' && styles.langButtonActive]}
          onPress={() => setLanguage('fr')}
        >
          <Text style={[styles.langText, language === 'fr' && styles.langTextActive]}>
            Français
          </Text>
        </TouchableOpacity>

        {/* Bouton Arabe */}
        <TouchableOpacity 
          style={[styles.langButton, language === 'ar' && styles.langButtonActive]}
          onPress={() => setLanguage('ar')}
        >
          <Text style={[styles.langText, language === 'ar' && styles.langTextActive]}>
            العربية
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A202C' },
  backButton: { padding: 8 },
  backButtonText: { fontSize: 16, color: '#3182CE', fontWeight: '600' },
  content: { padding: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginBottom: 20, color: '#2D3748' },
  langButton: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 12,
  },
  langButtonActive: {
    backgroundColor: '#3182CE',
    borderColor: '#3182CE',
  },
  langText: { fontSize: 16, fontWeight: '600', color: '#4A5568', textAlign: 'center' },
  langTextActive: { color: '#FFFFFF' },
});
