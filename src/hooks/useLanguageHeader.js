import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '../helpers/api_helper';

export const useLanguageHeader = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    setLanguage(i18n.language);
  }, [i18n.language]);

  return i18n.language;
}; 