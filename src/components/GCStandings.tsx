import { gcStandings, countryFlags } from '../data/race';
import { useI18n } from '../i18n/I18nContext';

export function GCStandings() {
  const { t } = useI18n();

  return (
    <div className="gc-standings">
      <h3 className="panel-title">{t('gcTop10')}</h3>
      <table className="gc-table">
        <thead>
          <tr>
            <th>#</th>
            <th>{t('rider')}</th>
            <th>{t('gap')}</th>
          </tr>
        </thead>
        <tbody>
          {gcStandings.map((rider) => (
            <tr key={rider.position} className={rider.position === 1 ? 'gc-table__leader' : ''}>
              <td>{rider.position}</td>
              <td>
                <span className="gc-table__flag">{countryFlags[rider.country] ?? ''}</span>
                {rider.rider}
                {rider.position === 1 && <span className="gc-table__yellow">🟡</span>}
              </td>
              <td>{rider.gap}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}