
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
