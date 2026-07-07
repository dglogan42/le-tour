import { useI18n } from '../i18n/I18nContext';

export function FlairBanner() {
  const { currentMeme, t, locale } = useI18n();

  return (
    <div className="flair-banner" lang={locale}>
      <span className="flair-banner__greeting">{t('greeting')} ☕🥐</span>
      <p className="flair-banner__quote" key={currentMeme.id}>
        <span className="flair-banner__emoji">{currentMeme.emoji}</span>
        « {currentMeme.quote} »
      </p>
      <span className="flair-banner__source">— {currentMeme.source}</span>
    </div>
  );
}