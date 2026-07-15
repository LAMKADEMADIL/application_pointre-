import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';

// ==========================================
// Écran Tableau de bord (Dashboard Screen)
// ==========================================
export default function DashboardScreen() {
  const router = useRouter();
  const { t, language } = useLanguage();
  
  // TODO: Récupérer les données de l'utilisateur connecté via Firebase/API
  const userName = "Gestionnaire";
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* En-tête du tableau de bord */}
      <View style={[styles.header, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
        <View style={{ alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }}>
          <Text style={styles.greeting}>{t('hello')}</Text>
          <Text style={styles.userName}>{userName}</Text>
        </View>
        
        {/* Bouton de profil ou déconnexion (Placeholder) */}
        <TouchableOpacity style={styles.profileBadge}>
          <Text style={styles.profileInitials}>G</Text>
        </TouchableOpacity>
      </View>

      {/* Contenu principal défilable */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={[styles.sectionTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
          {t('what_to_do')}
        </Text>

        {/* Grille de cartes d'action (Action Cards) */}
        <View style={styles.cardsGrid}>
          
          {/* Carte 1 : Prendre les présences */}
          <TouchableOpacity 
            style={[styles.card, styles.cardPrimary, { alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }]} 
            activeOpacity={0.9}
            onPress={() => router.push('/absence')}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>📝</Text>
            </View>
            <Text style={[styles.cardTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('absence_title')}</Text>
            <Text style={[styles.cardDescription, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {t('absence_desc')}
            </Text>
          </TouchableOpacity>

          {/* Carte 2 : Historique */}
          <TouchableOpacity style={[styles.card, styles.cardSecondary, { alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }]} activeOpacity={0.9}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>📅</Text>
            </View>
            <Text style={[styles.cardTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('history_title')}</Text>
            <Text style={[styles.cardDescription, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {t('history_desc')}
            </Text>
          </TouchableOpacity>

          {/* Carte 3 : Statistiques */}
          <TouchableOpacity style={[styles.card, styles.cardTertiary, { alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }]} activeOpacity={0.9}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>📊</Text>
            </View>
            <Text style={[styles.cardTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('stats_title')}</Text>
            <Text style={[styles.cardDescription, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {t('stats_desc')}
            </Text>
          </TouchableOpacity>

          {/* Carte 4 : Paramètres */}
          <TouchableOpacity 
            style={[styles.card, styles.cardDefault, { alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }]} 
            activeOpacity={0.9}
            onPress={() => router.push('/settings')}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>⚙️</Text>
            </View>
            <Text style={[styles.cardTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('settings_title')}</Text>
            <Text style={[styles.cardDescription, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {t('settings_desc')}
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ==========================================
// Styles de l'interface (Design moderne)
// ==========================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#718096',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A202C',
  },
  profileBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitials: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A5568',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3748',
    marginBottom: 20,
  },
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '47%', // Pour mettre deux cartes côte à côte
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    // Ombres
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardPrimary: {
    backgroundColor: '#EBF4FF', // Bleu clair
    borderColor: '#BEE3F8',
    borderWidth: 1,
  },
  cardSecondary: {
    backgroundColor: '#E6FFFA', // Vert clair (Teal)
    borderColor: '#B2F5EA',
    borderWidth: 1,
  },
  cardTertiary: {
    backgroundColor: '#FAF5FF', // Violet clair
    borderColor: '#E9D8FD',
    borderWidth: 1,
  },
  cardDefault: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderWidth: 1,
  },
  cardHeader: {
    marginBottom: 12,
  },
  cardIcon: {
    fontSize: 28,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 18,
  },
});
