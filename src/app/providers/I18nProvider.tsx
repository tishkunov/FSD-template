import i18n from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      ru: {
        translation: {
          'Главная': 'Главная',
          'Транзакции': 'Транзакции',
          'Аккаунт': 'Аккаунт',
          'Инвестиции': 'Инвестиции',
          'Кредитная карта': 'Кредитная карта',
          'Кредиты': 'Кредиты',
          'Сервисы': 'Сервисы',
          'Мои привилегии': 'Мои привилегии',
          'Настройки': 'Настройки',
        },
      },
      en: {
        translation: {
          'Главная': 'Home',
          'Транзакции': 'Transactions',
          'Аккаунт': 'Account',
          'Инвестиции': 'Investments',
          'Кредитная карта': 'Credit Card',
          'Кредиты': 'Loans',
          'Сервисы': 'Services',
          'Мои привилегии': 'My Privileges',
          'Настройки': 'Settings',
        },
      },
    },
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: { escapeValue: false },
  });
}

export const I18nProvider = ({ children }: { children: React.ReactNode }) => (
  <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
);
