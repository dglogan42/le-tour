import { getVisitedCities } from '../data/stages';
import { useI18n } from '../i18n/I18nContext';

interface CityTrackerProps {
  today?: Date;
}

export function CityTracker({ today = new Date() }: CityTrackerProps) {
  const { t, city } = useI18n();
  const visited = getVisitedCities(today);

  return (
    <div className="city-tracker">
      <h3 className="panel-title">{t('citiesVisited')}</h3>
      <p className="city-tracker__subtitle">
        {t('citiesSubtitle', { count: visited.length })}
      </p>
      <div className="city-tracker__grid">
        {visited.map((name, i) => (
          <div key={name} className="city-chip city-chip--visited">
            <span className="city-chip__num">{i + 1}</span>
            <span className="city-chip__name">{city(name)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}