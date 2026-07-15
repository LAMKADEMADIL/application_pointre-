import React, { useState } from 'react';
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

// ==========================================
// Données Simulées (Mock Data)
// ==========================================
const MOCK_GROUPS = ['DEV101', 'DEV102', 'RESEAU201'];
const MOCK_STUDENTS = [
  { id: '1', name: 'Ahmed Ali' },
  { id: '2', name: 'Sara Youssef' },
  { id: '3', name: 'Karim Mohamed' },
  { id: '4', name: 'Fatima Zahra' },
];

export default function AbsenceScreen() {
  const router = useRouter();
  
  // États (States)
  const [selectedGroup, setSelectedGroup] = useState(MOCK_GROUPS[0]);
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>({});

  // Marquer un étudiant
  const markStudent = (studentId: string, status: 'present' | 'absent') => {
    setAttendance((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  // Soumettre la présence
  const handleSubmit = () => {
    console.log('Présence soumise:', attendance);
    alert('Les présences ont été enregistrées avec succès ! (Simulation)');
    router.back(); // Retourner au tableau de bord
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* En-tête (Header) avec bouton retour */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Saisie d'Absence</Text>
        <View style={{ width: 60 }} /> {/* Espaceur */}
      </View>

      {/* Sélecteur de groupes (Group Selector) */}
      <View style={styles.groupSelectorContainer}>
        <Text style={styles.sectionTitle}>Sélecteur de groupe ({selectedGroup})</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.groupScroll}>
          {MOCK_GROUPS.map((group) => (
            <TouchableOpacity 
              key={group}
              style={[
                styles.groupChip,
                selectedGroup === group && styles.groupChipSelected
              ]}
              onPress={() => setSelectedGroup(group)}
            >
              <Text style={[
                styles.groupChipText,
                selectedGroup === group && styles.groupChipTextSelected
              ]}>
                {group}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Liste des étudiants (Students List) */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        <Text style={styles.sectionTitle}>Liste des stagiaires</Text>
        
        {MOCK_STUDENTS.map((student) => {
          const status = attendance[student.id];
          return (
            <View key={student.id} style={styles.studentCard}>
              <Text style={styles.studentName}>{student.name}</Text>
              
              <View style={styles.actionButtons}>
                {/* Bouton Présent */}
                <TouchableOpacity 
                  style={[
                    styles.actionBtn, 
                    status === 'present' ? styles.presentBtnActive : styles.btnInactive
                  ]}
                  onPress={() => markStudent(student.id, 'present')}
                >
                  <Text style={[
                    styles.actionBtnText,
                    status === 'present' && styles.actionBtnTextActive
                  ]}>Présent</Text>
                </TouchableOpacity>

                {/* Bouton Absent */}
                <TouchableOpacity 
                  style={[
                    styles.actionBtn, 
                    status === 'absent' ? styles.absentBtnActive : styles.btnInactive
                  ]}
                  onPress={() => markStudent(student.id, 'absent')}
                >
                  <Text style={[
                    styles.actionBtnText,
                    status === 'absent' && styles.actionBtnTextActive
                  ]}>Absent</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Bouton de validation final */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Enregistrer ({Object.keys(attendance).length}/{MOCK_STUDENTS.length})</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// Styles de l'interface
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A202C',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3182CE',
    fontWeight: '600',
  },
  groupSelectorContainer: {
    paddingTop: 20,
    backgroundColor: '#FFFFFF',
    paddingBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4A5568',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  groupScroll: {
    paddingHorizontal: 15,
  },
  groupChip: {
    backgroundColor: '#EDF2F7',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  groupChipSelected: {
    backgroundColor: '#3182CE',
  },
  groupChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A5568',
  },
  groupChipTextSelected: {
    color: '#FFFFFF',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100, // Pour espacer la liste par rapport au bouton de soumission
  },
  studentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // Ombres
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3748',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  btnInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
  },
  presentBtnActive: {
    backgroundColor: '#48BB78',
    borderColor: '#48BB78',
  },
  absentBtnActive: {
    backgroundColor: '#F56565',
    borderColor: '#F56565',
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#718096',
  },
  actionBtnTextActive: {
    color: '#FFFFFF',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  submitButton: {
    backgroundColor: '#3182CE',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
