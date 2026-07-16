import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';

// ==========================================
// Données Simulées Initiales (Mock Data)
// ==========================================
const INITIAL_STUDENTS = [
  { id: '1', name: 'أحمد علي' },
  { id: '2', name: 'سارة يوسف' },
  { id: '3', name: 'كريم محمد' },
  { id: '4', name: 'فاطمة الزهراء' },
];

type Student = { id: string; name: string };

export default function AbsenceScreen() {
  const router = useRouter();
  const { t, language } = useLanguage();
  
  // États (States)
  const [timeSlot, setTimeSlot] = useState<'morning' | 'evening'>('morning');
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent'>>({});
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);

  // État Modal Ajout
  const [isAddModalVisible, setAddModalVisible] = useState(false);
  const [newClientName, setNewClientName] = useState('');

  // État Modal Édition
  const [isEditModalVisible, setEditModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [editedName, setEditedName] = useState('');

  // Obtenir le jour actuel formaté
  const today = new Date();
  const currentDayName = today.toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', {
    weekday: 'long',
  });

  // Marquer un client
  const markStudent = (studentId: string, status: 'present' | 'absent') => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  // Ajouter un nouveau client
  const handleAddClient = () => {
    if (newClientName.trim() === '') return;
    const newId = Date.now().toString();
    setStudents([...students, { id: newId, name: newClientName.trim() }]);
    setNewClientName('');
    setAddModalVisible(false);
  };

  // Ouvrir le modal d'édition pour un client
  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setEditedName(student.name);
    setEditModalVisible(true);
  };

  // Sauvegarder les modifications du client
  const handleSaveEdit = () => {
    if (editedName.trim() === '' || !selectedStudent) return;
    setStudents(students.map((s) =>
      s.id === selectedStudent.id ? { ...s, name: editedName.trim() } : s
    ));
    setEditModalVisible(false);
    setSelectedStudent(null);
    setEditedName('');
  };

  // Supprimer un client
  const handleDeleteClient = (studentId: string) => {
    setStudents(students.filter((s) => s.id !== studentId));
    // Supprimer aussi son enregistrement de présence si existant
    setAttendance((prev) => {
      const updated = { ...prev };
      delete updated[studentId];
      return updated;
    });
  };

  // Soumettre la présence
  const handleSubmit = () => {
    console.log('Présence soumise:', attendance, 'Période:', timeSlot);
    alert(t('save_success'));
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* En-tête */}
      <View style={[styles.header, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{t('back')}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('absence_header')}</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* يوم الحالي */}
        <View style={{ alignItems: 'center', paddingTop: 20, paddingBottom: 5 }}>
          <Text style={styles.dayText}>
            {t('today_is')} <Text style={styles.dayBold}>{currentDayName.charAt(0).toUpperCase() + currentDayName.slice(1)}</Text>
          </Text>
        </View>

        {/* Sélecteur de période */}
        <View style={styles.timeSlotContainer}>
          <Text style={[styles.sectionTitle, { textAlign: 'center', marginHorizontal: 0 }]}>
            {t('working_hours_title')}
          </Text>
          <View style={[styles.timeSlotSwitch, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
            <TouchableOpacity
              style={[styles.timeSlotBtn, timeSlot === 'morning' && styles.timeSlotBtnActive]}
              onPress={() => setTimeSlot('morning')}
            >
              <Text style={[styles.timeSlotBtnText, timeSlot === 'morning' && styles.timeSlotTextActive]}>
                {t('morning_shift')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.timeSlotBtn, timeSlot === 'evening' && styles.timeSlotBtnActive]}
              onPress={() => setTimeSlot('evening')}
            >
              <Text style={[styles.timeSlotBtnText, timeSlot === 'evening' && styles.timeSlotTextActive]}>
                {t('evening_shift')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Liste des clients */}
        <View style={styles.listContainer}>
          {/* رأس القائمة مع زر الإضافة */}
          <View style={[styles.listHeaderContainer, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
            <Text style={[styles.sectionTitle, { textAlign: 'center', flex: 1 }]}>
              {t('student_list')}
            </Text>
            <TouchableOpacity style={styles.addClientBtn} onPress={() => setAddModalVisible(true)}>
              <Text style={styles.addClientBtnIcon}>➕</Text>
            </TouchableOpacity>
          </View>
          
          {/* بطاقات العملاء */}
          {students.map((student) => {
            const status = attendance[student.id];
            return (
              <View key={student.id} style={styles.studentCard}>
                {/* يمين: اسم العميل */}
                <Text style={[styles.studentName, { textAlign: 'right' }]}>
                  {student.name}
                </Text>

                {/* وسط: حاضر / غائب */}
                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                  <TouchableOpacity
                    style={[styles.actionBtn, status === 'present' ? styles.presentBtnActive : styles.btnInactive]}
                    onPress={() => markStudent(student.id, 'present')}
                  >
                    <Text style={[styles.actionBtnText, status === 'present' && styles.actionBtnTextActive]}>
                      {t('present')}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.actionBtn, status === 'absent' ? styles.absentBtnActive : styles.btnInactive]}
                    onPress={() => markStudent(student.id, 'absent')}
                  >
                    <Text style={[styles.actionBtnText, status === 'absent' && styles.actionBtnTextActive]}>
                      {t('absent')}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* يسار: تعديل + مسح */}
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                  <TouchableOpacity style={styles.editBtn} onPress={() => openEditModal(student)}>
                    <Text style={styles.editBtnText}>✏️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDeleteClient(student.id)}>
                    <Text style={styles.deleteBtnText}>🗑️</Text>
                  </TouchableOpacity>
                </View>

              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* زر الحفظ */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>
            {t('save')} ({Object.keys(attendance).length}/{students.length})
          </Text>
        </TouchableOpacity>
      </View>

      {/* ==================== Modal إضافة عميل ==================== */}
      <Modal animationType="fade" transparent={true} visible={isAddModalVisible} onRequestClose={() => setAddModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={[styles.modalTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {language === 'ar' ? 'إضافة عميل جديد' : 'Ajouter un nouveau client'}
            </Text>
            <TextInput
              style={[styles.modalInput, { textAlign: language === 'ar' ? 'right' : 'left' }]}
              placeholder={language === 'ar' ? 'اسم العميل...' : 'Nom du client...'}
              placeholderTextColor="#A0AEC0"
              value={newClientName}
              onChangeText={setNewClientName}
            />
            <View style={[styles.modalButtons, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
              <TouchableOpacity style={[styles.modalBtn, styles.modalCancelBtn]} onPress={() => { setAddModalVisible(false); setNewClientName(''); }}>
                <Text style={styles.modalCancelBtnText}>{language === 'ar' ? 'إلغاء' : 'Annuler'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, styles.modalSaveBtn]} onPress={handleAddClient}>
                <Text style={styles.modalSaveBtnText}>{language === 'ar' ? 'إضافة' : 'Ajouter'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* ==================== Modal تعديل عميل ==================== */}
      <Modal animationType="fade" transparent={true} visible={isEditModalVisible} onRequestClose={() => setEditModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={[styles.modalTitle, { textAlign: language === 'ar' ? 'right' : 'left' }]}>
              {language === 'ar' ? 'تعديل معلومات العميل' : 'Modifier les informations'}
            </Text>
            <TextInput
              style={[styles.modalInput, { textAlign: language === 'ar' ? 'right' : 'left' }]}
              placeholder={language === 'ar' ? 'الاسم الجديد...' : 'Nouveau nom...'}
              placeholderTextColor="#A0AEC0"
              value={editedName}
              onChangeText={setEditedName}
            />
            <View style={[styles.modalButtons, { flexDirection: language === 'ar' ? 'row-reverse' : 'row' }]}>
              <TouchableOpacity style={[styles.modalBtn, styles.modalCancelBtn]} onPress={() => setEditModalVisible(false)}>
                <Text style={styles.modalCancelBtnText}>{language === 'ar' ? 'إلغاء' : 'Annuler'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalBtn, styles.modalSaveBtn]} onPress={handleSaveEdit}>
                <Text style={styles.modalSaveBtnText}>{language === 'ar' ? 'حفظ التعديل' : 'Enregistrer'}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

// ==========================================
// Styles
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1A202C' },
  backButton: { padding: 8 },
  backButtonText: { fontSize: 16, color: '#3182CE', fontWeight: '600' },
  scrollContent: { paddingBottom: 100 },
  dayText: { fontSize: 18, color: '#4A5568' },
  dayBold: { fontWeight: 'bold', color: '#3182CE' },
  timeSlotContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#4A5568', marginHorizontal: 20, marginBottom: 10 },
  timeSlotSwitch: {
    marginHorizontal: 20,
    backgroundColor: '#EDF2F7',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  timeSlotBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  timeSlotBtnActive: { backgroundColor: '#3182CE' },
  timeSlotBtnText: { fontSize: 14, fontWeight: '600', color: '#4A5568' },
  timeSlotTextActive: { color: '#FFFFFF' },
  listContainer: { padding: 20 },
  listHeaderContainer: { alignItems: 'center', marginBottom: 15 },
  addClientBtn: {
    backgroundColor: '#EBF4FF',
    width: 36, height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#BEE3F8',
  },
  addClientBtnIcon: { fontSize: 16 },
  studentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row-reverse',    // الاتجاه معكوس: يسار إلى يمين
    justifyContent: 'space-between', // الاسم يمين، حضور وسط، أزرار يسار
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  studentName: { fontSize: 15, fontWeight: '600', color: '#2D3748', flex: 1, paddingHorizontal: 6 },
  editBtn: {
    width: 34, height: 34,
    borderRadius: 8,
    backgroundColor: '#EDF2F7',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  editBtnText: { fontSize: 14 },
  deleteBtn: {
    width: 34, height: 34,
    borderRadius: 8,
    backgroundColor: '#FFF5F5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FED7D7',
  },
  deleteBtnText: { fontSize: 14 },
  actionBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1 },
  btnInactive: { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0' },
  presentBtnActive: { backgroundColor: '#48BB78', borderColor: '#48BB78' },
  absentBtnActive: { backgroundColor: '#F56565', borderColor: '#F56565' },
  actionBtnText: { fontSize: 13, fontWeight: '600', color: '#718096' },
  actionBtnTextActive: { color: '#FFFFFF' },
  footer: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 20, backgroundColor: '#FFFFFF',
    borderTopWidth: 1, borderTopColor: '#E2E8F0',
  },
  submitButton: { backgroundColor: '#3182CE', borderRadius: 12, paddingVertical: 16, alignItems: 'center' },
  submitButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalContent: {
    width: '85%', backgroundColor: '#FFFFFF',
    borderRadius: 16, padding: 24,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2, shadowRadius: 8, elevation: 5,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#2D3748', marginBottom: 16 },
  modalInput: {
    backgroundColor: '#F7FAFC', borderWidth: 1, borderColor: '#E2E8F0',
    borderRadius: 10, padding: 12, fontSize: 16, color: '#1A202C', marginBottom: 20,
  },
  modalButtons: { gap: 12 },
  modalBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  modalCancelBtn: { backgroundColor: '#EDF2F7' },
  modalCancelBtnText: { color: '#4A5568', fontWeight: '600', fontSize: 15 },
  modalSaveBtn: { backgroundColor: '#3182CE' },
  modalSaveBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 },
});
