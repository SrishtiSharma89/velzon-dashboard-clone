
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      search: 'Search orders...',
      notifications: 'Notifications',
      myAccount: 'My Account',
      settings: 'Settings',
      logout: 'Logout',
      founder: 'Founder',
      dashboardSettings: 'Dashboard Settings',
      appearance: 'Appearance',
      dashboardVersion: 'Dashboard version',
      chooseLanguage: 'Choose Language',
      new_notifications: 'You have 3 new notifications.',
      choose_theme: 'Choose your preferred theme',
      dashboardAdministrator: 'Dashboard Administrator'
    },
  },

  es: {
    translation: {
      search: 'Buscar pedidos...',
      notifications: 'Notificaciones',
      myAccount: 'Mi cuenta',
      settings: 'Configuración',
      logout: 'Cerrar sesión',
      founder: 'Fundador',
      dashboardSettings: 'Configuración del panel',
      appearance: 'Apariencia',
      dashboardVersion: 'Versión del panel',
      chooseLanguage: 'Elegir idioma',
      new_notifications: 'Tienes 3 nuevas notificaciones.',
      choose_theme: 'Elige tu tema preferido',
      dashboardAdministrator: 'Administrador del panel'
    },
  },

  de: {
    translation: {
      search: 'Bestellungen suchen...',
      notifications: 'Benachrichtigungen',
      myAccount: 'Mein Konto',
      settings: 'Einstellungen',
      logout: 'Abmelden',
      founder: 'Gründer',
      dashboardSettings: 'Dashboard-Einstellungen',
      appearance: 'Darstellung',
      dashboardVersion: 'Dashboard-Version',
      chooseLanguage: 'Sprache wählen',
      new_notifications: 'Sie haben 3 neue Benachrichtigungen.',
      choose_theme: 'Wählen Sie Ihr bevorzugtes Thema',
      dashboardAdministrator: 'Dashboard-Administrator'
    },
  },

  it: {
    translation: {
      search: 'Cerca ordini...',
      notifications: 'Notifiche',
      myAccount: 'Il mio account',
      settings: 'Impostazioni',
      logout: 'Esci',
      founder: 'Fondatore',
      dashboardSettings: 'Impostazioni dashboard',
      appearance: 'Aspetto',
      dashboardVersion: 'Versione dashboard',
      chooseLanguage: 'Scegli la lingua',
      new_notifications: 'Hai 3 nuove notifiche.',
      choose_theme: 'Scegli il tema preferito',
      dashboardAdministrator: 'Amministratore della dashboard'
    },
  },

  ru: {
    translation: {
      search: 'Поиск заказов...',
      notifications: 'Уведомления',
      myAccount: 'Мой аккаунт',
      settings: 'Настройки',
      logout: 'Выйти',
      founder: 'Основатель',
      dashboardSettings: 'Настройки панели',
      appearance: 'Внешний вид',
      dashboardVersion: 'Версия панели',
      chooseLanguage: 'Выберите язык',
      new_notifications: 'У вас 3 новых уведомления.',
      choose_theme: 'Выберите предпочитаемую тему',
      dashboardAdministrator: 'Администратор панели'
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
