import React, { createContext, useContext, useEffect, useState } from 'react';

const LANGUAGE_STORAGE_KEY = 'fleetcheck-lang';

const translations = {
  en: {
    appName: 'FleetCheck Pro',
    tagline: 'Digital vehicle inspections for safer fleets',
    landingDescription:
      'Manage pre-trip inspections, post-trip inspections, vehicle reports, photos, repairs, and driver compliance — all in one platform.',
    trustedBy: 'Trusted by 2,500+ fleet companies worldwide',
    getStarted: 'Get Started',
    companyLogin: 'Company Login',
    driverRegistration: 'Driver Registration',
    login: 'Login',
    register: 'Register',
    vehicles: 'Vehicles',
    drivers: 'Drivers',
    inspectionsToday: 'Inspections Today',
    feature1Title: 'Digital Inspections',
    feature1Desc:
      'Complete pre-trip and post-trip inspections from any device with photo documentation.',
    feature2Title: 'Fleet Management',
    feature2Desc:
      'Track all vehicles, maintenance schedules, and compliance in one dashboard.',
    feature3Title: 'Real-Time Reports',
    feature3Desc:
      'Instant inspection reports with PDF export, email sharing, and compliance tracking.',
  },

  uk: {
    appName: 'FleetCheck Pro',
    tagline: 'Цифрові інспекції транспортних засобів для безпечних автопарків',
    landingDescription:
      'Керуйте передрейсовими оглядами, післярейсовими інспекціями, звітами про стан транспорту, фотографіями, ремонтами та відповідністю водіїв — усе в одній платформі.',
    trustedBy: 'Довіряють 2 500+ автопаркових компаній по всьому світу',
    getStarted: 'Почати',
    companyLogin: 'Вхід компанії',
    driverRegistration: 'Реєстрація водія',
    login: 'Увійти',
    register: 'Зареєструватися',
    vehicles: 'Транспорт',
    drivers: 'Водії',
    inspectionsToday: 'Інспекцій сьогодні',
    feature1Title: 'Цифрові інспекції',
    feature1Desc:
      'Виконуйте передрейсові та післярейсові огляди з будь-якого пристрою з фотодокументацією.',
    feature2Title: 'Управління автопарком',
    feature2Desc:
      'Відстежуйте всі транспортні засоби, графіки технічного обслуговування та відповідність в одній панелі.',
    feature3Title: 'Звіти в реальному часі',
    feature3Desc:
      'Миттєві звіти з експортом PDF, відправкою на пошту та відстеженням відповідності.',
  },

  es: {
    appName: 'FleetCheck Pro',
    tagline: 'Inspecciones digitales de vehículos para flotas más seguras',
    landingDescription:
      'Gestione inspecciones previas, inspecciones posteriores al viaje, informes de vehículos, fotos, reparaciones y cumplimiento de conductores — todo en una plataforma.',
    trustedBy: 'Confiado por más de 2,500 empresas de flotas en todo el mundo',
    getStarted: 'Comenzar',
    companyLogin: 'Acceso Empresa',
    driverRegistration: 'Registro de Conductor',
    login: 'Iniciar Sesión',
    register: 'Registrarse',
    vehicles: 'Vehículos',
    drivers: 'Conductores',
    inspectionsToday: 'Inspecciones Hoy',
    feature1Title: 'Inspecciones Digitales',
    feature1Desc:
      'Complete inspecciones previas y posteriores al viaje desde cualquier dispositivo con documentación fotográfica.',
    feature2Title: 'Gestión de Flota',
    feature2Desc:
      'Rastree todos los vehículos, mantenimiento y cumplimiento en un panel.',
    feature3Title: 'Informes en Tiempo Real',
    feature3Desc:
      'Informes instantáneos con exportación PDF, envío por correo y seguimiento de cumplimiento.',
  },

  fr: {
    appName: 'FleetCheck Pro',
    tagline: 'Inspections numériques de véhicules pour des flottes plus sûres',
    landingDescription:
      'Gérez les inspections avant trajet, après trajet, les rapports de véhicules, les photos, les réparations et la conformité des conducteurs — tout en une seule plateforme.',
    trustedBy: 'Approuvé par plus de 2 500 entreprises de flottes dans le monde',
    getStarted: 'Commencer',
    companyLogin: 'Connexion Entreprise',
    driverRegistration: 'Inscription Conducteur',
    login: 'Se Connecter',
    register: "S'inscrire",
    vehicles: 'Véhicules',
    drivers: 'Conducteurs',
    inspectionsToday: "Inspections Aujourd'hui",
    feature1Title: 'Inspections Numériques',
    feature1Desc:
      'Complétez les inspections avant et après trajet depuis n’importe quel appareil avec documentation photo.',
    feature2Title: 'Gestion de Flotte',
    feature2Desc:
      'Suivez tous les véhicules, la maintenance et la conformité dans un tableau de bord.',
    feature3Title: 'Rapports en Temps Réel',
    feature3Desc:
      'Rapports instantanés avec export PDF, envoi par email et suivi de conformité.',
  },
};

const I18nContext = createContext(null);

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
];

export function I18nProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
  });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }

  return context;
}