export type Language = 'fr' | 'ar';

export const translations = {
  fr: {
    // Login
    welcome: 'Bienvenue ! 👋',
    login_subtitle: 'Connectez-vous à votre espace gestionnaire.',
    email_label: 'Adresse Email',
    email_placeholder: 'Entrez votre email',
    password_label: 'Mot de passe',
    password_placeholder: 'Entrez votre mot de passe',
    forgot_password: 'Mot de passe oublié ?',
    login_button: 'Se connecter',

    // Dashboard
    hello: 'Bonjour,',
    what_to_do: 'Que souhaitez-vous faire ?',
    absence_title: "Saisie d'Absence",
    absence_desc: 'Marquer les présences et absences des groupes.',
    history_title: 'Historique',
    history_desc: "Consulter l'historique des absences précédentes.",
    stats_title: 'Statistiques',
    stats_desc: 'Aperçu général et taux de présence.',
    settings_title: 'Paramètres',
    settings_desc: 'Gérer vos préférences et votre compte.',

    // Absence
    back: '← Retour',
    absence_header: "Saisie d'Absence",
    group_selector: 'Sélecteur de groupe',
    student_list: 'Liste des clients',
    present: 'Présent',
    absent: 'Absent',
    save: 'Enregistrer',
    save_success: 'Les présences ont été enregistrées avec succès ! (Simulation)',
    working_hours_title: 'Sélecteur de la période',
    morning_shift: 'Matin (08:00 - 13:00)',
    evening_shift: 'Après-midi (14:00 - 19:00)',
    today_is: 'Aujourd\'hui : ',

    // Settings
    settings_header: 'Paramètres',
    choose_language: 'Choisir la langue :',
  },
  ar: {
    // Login
    welcome: 'مرحباً بك ! 👋',
    login_subtitle: 'قم بتسجيل الدخول إلى مساحة الإدارة الخاصة بك.',
    email_label: 'البريد الإلكتروني',
    email_placeholder: 'أدخل بريدك الإلكتروني',
    password_label: 'كلمة المرور',
    password_placeholder: 'أدخل كلمة المرور',
    forgot_password: 'هل نسيت كلمة المرور؟',
    login_button: 'تسجيل الدخول',

    // Dashboard
    hello: 'مرحباً،',
    what_to_do: 'ماذا تريد أن تفعل؟',
    absence_title: 'تسجيل الغياب',
    absence_desc: 'تسجيل الحضور والغياب للمجموعات.',
    history_title: 'السجل',
    history_desc: 'عرض سجل الغيابات السابقة.',
    stats_title: 'الإحصائيات',
    stats_desc: 'نظرة عامة ومعدلات الحضور.',
    settings_title: 'الإعدادات',
    settings_desc: 'إدارة تفضيلاتك وحسابك.',

    // Absence
    back: '← رجوع',
    absence_header: 'تسجيل الغياب',
    group_selector: 'اختيار المجموعة',
    student_list: 'قائمة العملاء',
    present: 'حاضر',
    absent: 'غائب',
    save: 'حفظ',
    save_success: 'تم حفظ سجل الحضور والغياب بنجاح! (محاكاة)',
    working_hours_title: 'اختيار الفترة الزمنية',
    morning_shift: 'الصباح (08:00 - 13:00)',
    evening_shift: 'المساء (14:00 - 19:00)',
    today_is: 'اليوم: ',

    // Settings
    settings_header: 'الإعدادات',
    choose_language: 'اختر اللغة:',
  }
};
