import { useI18n } from '../i18n/I18nContext';

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n();

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')}
      aria-label={`Switch to ${t('langSwitch')}`}
      title={t('langSwitch')}
    >
      <span className={`lang-toggle__flag ${locale === 'fr' ? 'lang-toggle__flag--active' : ''}`}>🇫🇷</span>
      <span className="lang-toggle__divider" />
      <span className={`lang-toggle__flag ${locale === 'en' ? 'lang-toggle__flag--active' : ''}`}>🇬🇧</span>
    </button>
  );
}