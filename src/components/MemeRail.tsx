import { memes } from '../data/memes';
import { useI18n } from '../i18n/I18nContext';

const FEATURED_IDS = ['allons-y', 'asterix', 'hon-hon', 'omelette', 'oh-lala', 'i-am-yellow'];

interface MemeRailProps {
  onMemeClick: (memeId: string) => void;
}

export function MemeRail({ onMemeClick }: MemeRailProps) {
  const { locale, t } = useI18n();
  const featured = memes.filter((m) => FEATURED_IDS.includes(m.id));

  return (
    <div className="meme-rail">
      <h3 className="panel-title">{t('memeRailTitle')}</h3>
      <div className="meme-rail__chips">
        {featured.map((meme) => (
          <button
            key={meme.id}
            type="button"
            className={`meme-chip ${meme.id === 'allons-y' ? 'meme-chip--doctor' : ''}`}
            onClick={() => onMemeClick(meme.id)}
            title={meme.quote[locale]}
          >
            <span className="meme-chip__emoji">{meme.emoji}</span>
            <span className="meme-chip__label">
              {meme.id === 'allons-y' ? 'ALLONS-Y!' : meme.source.split('·')[0].trim()}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}