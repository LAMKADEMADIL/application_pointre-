import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';

// ==========================================
// Écran de Connexion (Login Screen)
// ==========================================
export default function LoginScreen() {
  const router = useRouter();
  const { t, language } = useLanguage();
  // États locaux pour gérer les champs de saisie
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Fonction appelée lors du clic sur le bouton de connexion
  const handleLogin = () => {
    // TODO: Plus tard, valider avec Firebase.
    console.log("Tentative de connexion avec:", email);
    
    // Navigation vers le tableau de bord avec données simulées
    router.push('/dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      {/* Permet de cacher le clavier lorsqu'on clique en dehors des champs */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.innerContainer}
        >
          {/* Section d'en-tête (Titres) */}
          <View style={[styles.header, { alignItems: language === 'ar' ? 'flex-end' : 'flex-start' }]}>
            <Text style={styles.title}>{t('welcome')}</Text>
            <Text style={[styles.subtitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {t('login_subtitle')}
            </Text>
          </View>

          {/* Section du formulaire */}
          <View style={styles.form}>
            {/* Champ Email */}
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('email_label')}</Text>
              <TextInput
                style={[styles.input, { textAlign: language === 'ar' ? 'right' : 'left' }]}
                placeholder={t('email_placeholder')}
                placeholderTextColor="#A0AEC0"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Champ Mot de passe */}
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { textAlign: language === 'ar' ? 'right' : 'left' }]}>{t('password_label')}</Text>
              <TextInput
                style={[styles.input, { textAlign: language === 'ar' ? 'right' : 'left' }]}
                placeholder={t('password_placeholder')}
                placeholderTextColor="#A0AEC0"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            {/* Lien mot de passe oublié */}
            <TouchableOpacity style={[styles.forgotPassword, { alignSelf: language === 'ar' ? 'flex-start' : 'flex-end' }]}>
              <Text style={styles.forgotPasswordText}>{t('forgot_password')}</Text>
            </TouchableOpacity>

            {/* Bouton de connexion */}
            <TouchableOpacity
              style={styles.loginButton}
              activeOpacity={0.8}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>{t('login_button')}</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

// ==========================================
// Styles de l'interface (Design moderne)
// ==========================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAFC', // Fond clair et moderne
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center', // Centrer le contenu verticalement
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1A202C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    lineHeight: 24,
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#2D3748',
    // Ombres subtiles pour un effet premium
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 30,
  },
  forgotPasswordText: {
    color: '#3182CE',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#3182CE', // Bleu moderne
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    // Ombres pour le bouton
    shadowColor: '#3182CE',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
