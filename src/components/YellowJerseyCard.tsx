import { yellowJersey, countryFlags } from '../data/race';
import { useI18n } from '../i18n/I18nContext';

interface YellowJerseyCardProps {
  currentStage: number;
}

export function YellowJerseyCard({ currentStage }: YellowJerseyCardProps) {
  const { t } = useI18n();
  const flag = countryFlags[yellowJersey.country] ?? '🏳️';

  return (
    <div className="yellow-card">
      <div className="yellow-card__stripe" />
      <div className="yellow-card__content">
        <div className="yellow-card__badge">{t('maillotJaune')}</div>
        <div className="yellow-card__rider">
          <span className="yellow-card__flag">{flag}</span>
          <h2>{yellowJersey.rider}</h2>
        </div>
        <p className="yellow-card__team">{yellowJersey.team}</p>
        <div className="yellow-card__stats">
          <div>
            <span className="stat-label">{t('gcTime')}</span>
            <span className="stat-value">{yellowJersey.time}</span>
          </div>
          <div>
            <span className="stat-label">{t('sinceStage')}</span>
            <span className="stat-value">{yellowJersey.sinceStage}</span>
          </div>
          <div>
            <span className="stat-label">{t('today')}</span>
            <span className="stat-value">{t('stage')} {currentStage}</span>
          </div>
        </div>
      </div>
    </div>
  );
}