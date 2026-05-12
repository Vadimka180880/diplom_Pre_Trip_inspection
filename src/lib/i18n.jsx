import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const LANGUAGE_STORAGE_KEY = 'fleetcheck-lang';

const translations = {
  en: {
    // App
    appName: 'FleetCheck Pro',

    // Landing
    tagline: 'Digital vehicle inspections for safer fleets',
    landingDescription:
      'Manage pre-trip inspections, post-trip inspections, vehicle reports, photos, repairs, and driver compliance — all in one platform.',
    trustedBy: 'Trusted by 2,500+ fleet companies worldwide',
    getStarted: 'Get Started',
    companyLogin: 'Company Login',
    driverRegistration: 'Driver Registration',

    feature1Title: 'Digital Inspections',
    feature1Desc:
      'Complete pre-trip and post-trip inspections from any device with photo documentation.',
    feature2Title: 'Fleet Management',
    feature2Desc:
      'Track all vehicles, maintenance schedules, and compliance in one dashboard.',
    feature3Title: 'Real-Time Reports',
    feature3Desc:
      'Instant inspection reports with PDF export, email sharing, and compliance tracking.',

    // Auth
    login: 'Login',
    register: 'Register',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    resetPassword: 'Reset Password',
    newPassword: 'New Password',
    sendResetLink: 'Send Reset Link',
    createAccount: 'Create Company Account',
    driverRegLink: 'Register as Driver with Invitation Code',
    selectRole: 'Select Your Role',
    companyManager: 'Company Manager',
    driver: 'Driver',
    mechanic: 'Mechanic',
    admin: 'Admin',
    continueWithGoogle: 'Continue with Google',
    orContinueWith: 'or continue with',

    // General actions
    back: 'Back',
    next: 'Next',
    finish: 'Finish',
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    download: 'Download',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    add: 'Add',
    close: 'Close',
    loading: 'Loading...',
    noData: 'No data available',
    success: 'Success',
    error: 'Error',
    warning: 'Warning',
    description: 'Description',

    // Department selection
    selectDepartment: 'Select Your Business Type',
    selectDepartmentDesc: 'Choose the category that best describes your fleet operation',
    trucking: 'Trucking Company',
    construction: 'Construction Equipment',
    boomLift: 'Boom Lift Rental',
    delivery: 'Delivery Fleet',
    taxi: 'Taxi / Passenger Transport',
    serviceVehicles: 'Service Vehicles',
    other: 'Other',

    // Company setup
    companySetup: 'Company Setup',
    step1Title: 'Company Information',
    step2Title: 'Company Settings',
    step3Title: 'Invite Drivers',
    step4Title: 'Add Vehicles',
    step5Title: 'Setup Complete',
    companyName: 'Company Name',
    country: 'Country',
    stateProvince: 'State / Province / Region',
    city: 'City',
    address: 'Address',
    phone: 'Phone',
    website: 'Website',
    dotNumber: 'DOT / License / Registration Number',
    industryType: 'Industry Type',
    preferredLanguage: 'Preferred Language',
    measurementUnits: 'Measurement Units',
    miles: 'Miles',
    kilometers: 'Kilometers',
    timeFormat: 'Time Format',
    inspectionType: 'Inspection Type',
    preTripOnly: 'Pre-Trip Only',
    postTripOnly: 'Post-Trip Only',
    both: 'Both',
    invitationCode: 'Invitation Code',
    copyCode: 'Copy Code',
    shareCode: 'Share Code',
    inviteDriver: 'Invite Driver',
    workspaceReady: 'Your company workspace is ready!',
    startUsing: 'Start Using FleetCheck Pro',

    // Driver registration
    firstName: 'First Name',
    lastName: 'Last Name',
    driverLicenseNumber: 'Driver License Number',
    licenseExpiration: 'License Expiration Date',
    dateOfBirth: 'Date of Birth',
    uploadLicensePhoto: 'Upload Driver License Photo',
    pendingApproval: 'Your registration is pending manager approval.',
    pendingApprovalDesc:
      'You will receive a notification once your account has been approved by your fleet manager.',

    // Dashboard
    dashboard: 'Dashboard',
    totalVehicles: 'Total Vehicles',
    activeDrivers: 'Active Drivers',
    pendingApprovals: 'Pending Approvals',
    inspectionsToday: 'Inspections Today',
    failedInspections: 'Failed Inspections',
    openRepairs: 'Open Repairs',
    outOfService: 'Out of Service',
    inspectionsThisWeek: 'Inspections This Week',
    issuesByCategory: 'Issues by Category',
    repairStatus: 'Repair Status',
    recentActivity: 'Recent Activity',

    // Driver dashboard
    startPreTrip: 'Start Pre-Trip Inspection',
    startPostTrip: 'Start Post-Trip Inspection',
    myVehicle: 'My Vehicle',
    myHistory: 'My Inspection History',
    reportProblem: 'Report a Problem',
    settings: 'Settings',
    assignedVehicle: 'Assigned Vehicle',

    // Vehicles
    vehicles: 'Vehicles',
    addVehicle: 'Add Vehicle',
    vehicle: 'Vehicle',
    vehicleName: 'Vehicle Name',
    unitNumber: 'Unit Number',
    licensePlate: 'License Plate',
    vin: 'VIN',
    vehicleType: 'Vehicle Type',
    make: 'Make',
    model: 'Model',
    year: 'Year',
    odometer: 'Odometer',
    engineHours: 'Engine Hours',
    photoUpload: 'Upload Photo',
    status: 'Status',
    active: 'Active',
    needsRepair: 'Needs Repair',
    outOfServiceStatus: 'Out of Service',
    lastInspection: 'Last Inspection',
    assignedDriver: 'Assigned Driver',
    editVehicle: 'Edit Vehicle',
    startInspection: 'Start Inspection',
    viewReports: 'View Reports',
    markOutOfService: 'Mark Out of Service',
    inspectionHistory: 'Inspection History',
    repairHistory: 'Repair History',
    documents: 'Documents',
    photos: 'Photos',

    // Inspections
    inspections: 'Inspections',
    preTripInspection: 'Pre-Trip Inspection',
    postTripInspection: 'Post-Trip Inspection',
    dateTime: 'Date & Time',
    location: 'Location',
    exterior: 'Exterior',
    tiresWheels: 'Tires & Wheels',
    lightsSignals: 'Lights & Signals',
    brakes: 'Brakes',
    steering: 'Steering',
    mirrors: 'Mirrors',
    windshield: 'Windshield',
    horn: 'Horn',
    fluidLevels: 'Fluid Levels',
    safetyEquipment: 'Safety Equipment',
    boomLiftEquipment: 'Boom / Lift / Equipment',
    documentsSection: 'Documents',
    trailer: 'Trailer',
    pass: 'Pass',
    fail: 'Fail',
    na: 'N/A',
    addComment: 'Add Comment',
    addPhoto: 'Add Photo',
    driverSignature: 'Driver Signature',
    submitInspection: 'Submit Inspection',
    saveDraft: 'Save Draft',
    inspectionComplete: 'Inspection completed successfully!',
    vehicleReady: 'Vehicle is ready for operation.',
    issuesFound: 'Issues found. Manager review required.',
    createRepairRequest: 'Create Repair Request',
    notifyManager: 'Notify Manager',
    duplicatePhotoWarning: 'This photo may already exist. Please take a new photo.',

    // Post-trip
    vehicleCondition: 'Vehicle Condition After Trip',
    newDamage: 'New Damage',
    mechanicalIssues: 'Mechanical Issues',
    tireCondition: 'Tire Condition',
    lights: 'Lights',
    fluidLeaks: 'Fluid Leaks',
    notes: 'Notes',

    // Repairs
    repairs: 'Repairs',
    newRepairRequest: 'New Repair Request',
    reportedBy: 'Reported By',
    issueCategory: 'Issue Category',
    priority: 'Priority',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
    open: 'Open',
    inProgress: 'In Progress',
    waitingParts: 'Waiting for Parts',
    completed: 'Completed',
    assignedMechanic: 'Assigned Mechanic',
    estimatedCompletion: 'Estimated Completion',

    // Reports
    reports: 'Reports',
    dateRange: 'Date Range',
    inspectionTypeFilter: 'Inspection Type',
    result: 'Result',
    issues: 'Issues',
    signature: 'Signature',
    exportPDF: 'Export PDF',
    exportCSV: 'Export CSV',
    emailReport: 'Email Report',

    // Settings
    companyProfile: 'Company Profile',
    usersRoles: 'Users & Roles',
    languages: 'Languages',
    theme: 'Theme',
    inspectionTemplates: 'Inspection Templates',
    notificationSettings: 'Notification Settings',
    security: 'Security',
    billing: 'Billing',
    lightMode: 'Light Mode',
    darkMode: 'Dark Mode',
    systemDefault: 'System Default',

    // Navigation
    home: 'Home',
    inspect: 'Inspect',
    profile: 'Profile',
    drivers: 'Drivers',

    // Notifications
    notifNewDriver: 'New driver waiting for approval',
    notifFailedInspection: 'Failed inspection submitted',
    notifOutOfService: 'Vehicle marked out of service',
    notifRepairComplete: 'Repair request completed',
    notifLicenseExpiring: 'Driver license expiring soon',
    notifInspectionOverdue: 'Inspection overdue',

    // Errors / placeholders
    pageNotFound: 'Page not found.',
    backToHome: 'Back to home',
    pageComingSoon: 'This page will be migrated in the next steps.',
  },

  uk: {
    // App
    appName: 'FleetCheck Pro',

    // Landing
    tagline: 'Цифрові інспекції транспортних засобів для безпечних автопарків',
    landingDescription:
      'Керуйте передрейсовими оглядами, післярейсовими інспекціями, звітами про стан транспорту, фотографіями, ремонтами та відповідністю водіїв — усе в одній платформі.',
    trustedBy: 'Довіряють 2 500+ автопаркових компаній по всьому світу',
    getStarted: 'Почати',
    companyLogin: 'Вхід компанії',
    driverRegistration: 'Реєстрація водія',

    feature1Title: 'Цифрові інспекції',
    feature1Desc:
      'Виконуйте передрейсові та післярейсові огляди з будь-якого пристрою з фотодокументацією.',
    feature2Title: 'Управління автопарком',
    feature2Desc:
      'Відстежуйте всі транспортні засоби, графіки технічного обслуговування та відповідність в одній панелі.',
    feature3Title: 'Звіти в реальному часі',
    feature3Desc:
      'Миттєві звіти з експортом PDF, відправкою на пошту та відстеженням відповідності.',

    // Auth
    login: 'Увійти',
    register: 'Зареєструватися',
    email: 'Електронна пошта',
    password: 'Пароль',
    confirmPassword: 'Підтвердити пароль',
    forgotPassword: 'Забули пароль?',
    resetPassword: 'Скинути пароль',
    newPassword: 'Новий пароль',
    sendResetLink: 'Надіслати посилання',
    createAccount: 'Створити обліковий запис компанії',
    driverRegLink: 'Зареєструватися водієм з кодом запрошення',
    selectRole: 'Виберіть роль',
    companyManager: 'Менеджер компанії',
    driver: 'Водій',
    mechanic: 'Механік',
    admin: 'Адміністратор',
    continueWithGoogle: 'Продовжити з Google',
    orContinueWith: 'або продовжити з',

    // General actions
    back: 'Назад',
    next: 'Далі',
    finish: 'Завершити',
    save: 'Зберегти',
    cancel: 'Скасувати',
    submit: 'Надіслати',
    search: 'Пошук',
    filter: 'Фільтр',
    export: 'Експорт',
    download: 'Завантажити',
    edit: 'Редагувати',
    delete: 'Видалити',
    view: 'Переглянути',
    add: 'Додати',
    close: 'Закрити',
    loading: 'Завантаження...',
    noData: 'Немає даних',
    success: 'Успіх',
    error: 'Помилка',
    warning: 'Попередження',
    description: 'Опис',

    // Department selection
    selectDepartment: 'Виберіть тип бізнесу',
    selectDepartmentDesc: 'Оберіть категорію, що найкраще описує вашу діяльність',
    trucking: 'Вантажні перевезення',
    construction: 'Будівельна техніка',
    boomLift: 'Оренда підйомників',
    delivery: 'Служба доставки',
    taxi: 'Таксі / Пасажирський транспорт',
    serviceVehicles: 'Сервісні автомобілі',
    other: 'Інше',

    // Company setup
    companySetup: 'Налаштування компанії',
    step1Title: 'Інформація про компанію',
    step2Title: 'Налаштування компанії',
    step3Title: 'Запросити водіїв',
    step4Title: 'Додати транспорт',
    step5Title: 'Налаштування завершено',
    companyName: 'Назва компанії',
    country: 'Країна',
    stateProvince: 'Область / Регіон',
    city: 'Місто',
    address: 'Адреса',
    phone: 'Телефон',
    website: 'Веб-сайт',
    dotNumber: 'DOT / Ліцензія / Реєстраційний номер',
    industryType: 'Тип галузі',
    preferredLanguage: 'Мова',
    measurementUnits: 'Одиниці вимірювання',
    miles: 'Милі',
    kilometers: 'Кілометри',
    timeFormat: 'Формат часу',
    inspectionType: 'Тип інспекції',
    preTripOnly: 'Тільки передрейсова',
    postTripOnly: 'Тільки післярейсова',
    both: 'Обидві',
    invitationCode: 'Код запрошення',
    copyCode: 'Копіювати код',
    shareCode: 'Поділитися кодом',
    inviteDriver: 'Запросити водія',
    workspaceReady: 'Робочий простір компанії готовий!',
    startUsing: 'Почати використання FleetCheck Pro',

    // Driver registration
    firstName: "Ім'я",
    lastName: 'Прізвище',
    driverLicenseNumber: 'Номер посвідчення водія',
    licenseExpiration: 'Дата закінчення ліцензії',
    dateOfBirth: 'Дата народження',
    uploadLicensePhoto: 'Завантажити фото ліцензії',
    pendingApproval: 'Ваша реєстрація очікує на підтвердження менеджера.',
    pendingApprovalDesc:
      'Ви отримаєте сповіщення, коли ваш обліковий запис буде підтверджено.',

    // Dashboard
    dashboard: 'Панель управління',
    totalVehicles: 'Всього транспорту',
    activeDrivers: 'Активні водії',
    pendingApprovals: 'Очікують підтвердження',
    inspectionsToday: 'Інспекцій сьогодні',
    failedInspections: 'Не пройшли інспекцію',
    openRepairs: 'Відкриті ремонти',
    outOfService: 'Не на ходу',
    inspectionsThisWeek: 'Інспекції за тиждень',
    issuesByCategory: 'Проблеми за категоріями',
    repairStatus: 'Статус ремонтів',
    recentActivity: 'Остання активність',

    // Driver dashboard
    startPreTrip: 'Почати передрейсовий огляд',
    startPostTrip: 'Почати післярейсовий огляд',
    myVehicle: 'Мій транспорт',
    myHistory: 'Історія моїх інспекцій',
    reportProblem: 'Повідомити про проблему',
    settings: 'Налаштування',
    assignedVehicle: 'Призначений транспорт',

    // Vehicles
    vehicles: 'Транспорт',
    addVehicle: 'Додати транспорт',
    vehicle: 'Транспорт',
    vehicleName: 'Назва транспорту',
    unitNumber: 'Номер одиниці',
    licensePlate: 'Номерний знак',
    vin: 'VIN',
    vehicleType: 'Тип транспорту',
    make: 'Марка',
    model: 'Модель',
    year: 'Рік',
    odometer: 'Одометр',
    engineHours: 'Мотогодини',
    photoUpload: 'Завантажити фото',
    status: 'Статус',
    active: 'Активний',
    needsRepair: 'Потребує ремонту',
    outOfServiceStatus: 'Не на ходу',
    lastInspection: 'Остання інспекція',
    assignedDriver: 'Призначений водій',
    editVehicle: 'Редагувати',
    startInspection: 'Почати інспекцію',
    viewReports: 'Переглянути звіти',
    markOutOfService: 'Позначити не на ходу',
    inspectionHistory: 'Історія інспекцій',
    repairHistory: 'Історія ремонтів',
    documents: 'Документи',
    photos: 'Фото',

    // Inspections
    inspections: 'Інспекції',
    preTripInspection: 'Передрейсовий огляд',
    postTripInspection: 'Післярейсовий огляд',
    dateTime: 'Дата і час',
    location: 'Місцезнаходження',
    exterior: 'Зовнішній вигляд',
    tiresWheels: 'Шини та колеса',
    lightsSignals: 'Світло та сигнали',
    brakes: 'Гальма',
    steering: 'Рульове управління',
    mirrors: 'Дзеркала',
    windshield: 'Лобове скло',
    horn: 'Звуковий сигнал',
    fluidLevels: 'Рівні рідин',
    safetyEquipment: 'Засоби безпеки',
    boomLiftEquipment: 'Підйомне обладнання',
    documentsSection: 'Документи',
    trailer: 'Причіп',
    pass: 'Пройшов',
    fail: 'Не пройшов',
    na: 'Н/З',
    addComment: 'Додати коментар',
    addPhoto: 'Додати фото',
    driverSignature: 'Підпис водія',
    submitInspection: 'Надіслати інспекцію',
    saveDraft: 'Зберегти чернетку',
    inspectionComplete: 'Інспекція успішно завершена!',
    vehicleReady: 'Транспорт готовий до роботи.',
    issuesFound: 'Виявлено проблеми. Потрібен перегляд менеджера.',
    createRepairRequest: 'Створити заявку на ремонт',
    notifyManager: 'Повідомити менеджера',
    duplicatePhotoWarning: 'Це фото може вже існувати. Будь ласка, зробіть нове.',

    // Post-trip
    vehicleCondition: 'Стан транспорту після рейсу',
    newDamage: 'Нові пошкодження',
    mechanicalIssues: 'Механічні проблеми',
    tireCondition: 'Стан шин',
    lights: 'Світло',
    fluidLeaks: 'Витоки рідин',
    notes: 'Примітки',

    // Repairs
    repairs: 'Ремонти',
    newRepairRequest: 'Нова заявка на ремонт',
    reportedBy: 'Повідомив',
    issueCategory: 'Категорія проблеми',
    priority: 'Пріоритет',
    low: 'Низький',
    medium: 'Середній',
    high: 'Високий',
    critical: 'Критичний',
    open: 'Відкрито',
    inProgress: 'В роботі',
    waitingParts: 'Очікування запчастин',
    completed: 'Завершено',
    assignedMechanic: 'Призначений механік',
    estimatedCompletion: 'Орієнтовне завершення',

    // Reports
    reports: 'Звіти',
    dateRange: 'Діапазон дат',
    inspectionTypeFilter: 'Тип інспекції',
    result: 'Результат',
    issues: 'Проблеми',
    signature: 'Підпис',
    exportPDF: 'Експорт PDF',
    exportCSV: 'Експорт CSV',
    emailReport: 'Надіслати звіт',

    // Settings
    companyProfile: 'Профіль компанії',
    usersRoles: 'Користувачі та ролі',
    languages: 'Мови',
    theme: 'Тема',
    inspectionTemplates: 'Шаблони інспекцій',
    notificationSettings: 'Налаштування сповіщень',
    security: 'Безпека',
    billing: 'Оплата',
    lightMode: 'Світла тема',
    darkMode: 'Темна тема',
    systemDefault: 'Системна',

    // Navigation
    home: 'Головна',
    inspect: 'Огляд',
    profile: 'Профіль',
    drivers: 'Водії',

    // Notifications
    notifNewDriver: 'Новий водій очікує підтвердження',
    notifFailedInspection: 'Подано невдалу інспекцію',
    notifOutOfService: 'Транспорт позначено як не на ходу',
    notifRepairComplete: 'Заявку на ремонт завершено',
    notifLicenseExpiring: 'Ліцензія водія скоро закінчується',
    notifInspectionOverdue: 'Інспекція прострочена',

    // Errors / placeholders
    pageNotFound: 'Сторінку не знайдено.',
    backToHome: 'Повернутися на головну',
    pageComingSoon: 'Цю сторінку буде перенесено на наступних етапах.',
  },
};

const I18nContext = createContext(null);

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
];

function getInitialLanguage() {
  const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (savedLanguage && translations[savedLanguage]) {
    return savedLanguage;
  }

  return 'en';
}

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage) => {
    if (!translations[nextLanguage]) return;
    setLanguageState(nextLanguage);
  };

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      languages: LANGUAGES,
      t,
    }),
    [language]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }

  return context;
}