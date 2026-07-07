import { useCallback, useMemo, useState } from 'react';
import { TourMap } from './components/TourMap';
import { YellowJerseyCard } from './components/YellowJerseyCard';
import { StageTimeline } from './components/StageTimeline';
import { CityTracker } from './components/CityTracker';
import { GCStandings } from './components/GCStandings';
import { LanguageToggle } from './components/LanguageToggle';
import { OsmSearch } from './components/OsmSearch';
import { FlairBanner } from './components/FlairBanner';
import { MemeBurst } from './components/MemeBurst';
import { MemeRail } from './components/MemeRail';
import { useFollowYellow } from './hooks/useFollowYellow';
import { useI18n } from './i18n/I18nContext';
import { allonsYMeme } from './data/memes';
import type { Meme } from './data/memes';
import { stages, getCurrentStage, getYellowPath, getCompletedStages, TOTAL_DISTANCE } from './data/stages';
import type { OsmPlace } from './services/osm';

const TODAY = new Date('2026-07-07');

export default function App() {
  const { t, city, stageTypeLabel, locale, footerMeme, getMemeById } = useI18n();
  const [selectedStage, setSelectedStage] = useState<number | null>(null);
  const [osmFocus, setOsmFocus] = useState<OsmPlace | null>(null);
  const [burstMeme, setBurstMeme] = useState<Meme | null>(null);
  const yellowPath = useMemo(() => getYellowPath(TODAY), []);
  const { following, progress, position, start, stop, reset } = useFollowYellow(yellowPath, 0.004);

  const currentStage = getCurrentStage(TODAY);
  const completedCount = getCompletedStages(TODAY).length;
  const progressPct = Math.round((completedCount / 21) * 100);

  const distanceLabel = TOTAL_DISTANCE.toLocaleString(locale === 'fr' ? 'fr-FR' : 'en-GB');

  const triggerBurst = useCallback((meme: Meme) => {
    setBurstMeme(null);
    requestAnimationFrame(() => setBurstMeme(meme));
  }, []);

  const handleFollow = () => {
    if (following) {
      stop();
    } else {
      triggerBurst(allonsYMeme);
      start();
    }
  };

  const handleMemeClick = (memeId: string) => {
    const meme = getMemeById(memeId);
    if (meme) triggerBurst(meme);
  };

  const handleBurstDone = useCallback(() => setBurstMeme(null), []);

  return (
    <div className="app">
      <MemeBurst meme={burstMeme} onDone={handleBurstDone} />

      <div className="tricolore" aria-hidden>
        <span className="tricolore__bleu" />
        <span className="tricolore__blanc" />
        <span className="tricolore__rouge" />
      </div>

      <header className="header">
        <div className="header__brand">
          <div className="header__logo">
            <span className="header__yellow-dot" />
            <h1>Le Tour</h1>
          </div>
          <p className="header__tagline">{t('tagline')}</p>
        </div>

        <FlairBanner />

        <div className="header__actions">
          <LanguageToggle />
        </div>

        <div className="header__meta">
          <span className="header__edition">{t('edition')}</span>
          <span className="header__dates">{t('dates')}</span>
          <span className="header__distance">{distanceLabel} km</span>
        </div>

        <div className="header__progress">
          <div className="progress-bar">
            <div className="progress-bar__fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="progress-label">{t('stagesComplete', { done: completedCount })}</span>
        </div>
      </header>

      <main className="main">
        <section className="map-section">
          <OsmSearch onSelectPlace={setOsmFocus} />
          <TourMap
            stages={stages}
            selectedStage={selectedStage}
            followPosition={following || progress > 0 ? position : null}
            osmFocus={osmFocus}
            today={TODAY}
          />
          <div className="follow-controls">
            <button
              type="button"
              className={`follow-btn ${following ? 'follow-btn--active' : ''} ${!following ? 'follow-btn--doctor' : ''}`}
              onClick={handleFollow}
            >
              <span className="follow-btn__icon">{following ? '🟡' : '🧣'}</span>
              {following ? t('pause') : t('followWithDoctor')}
            </button>
            <button type="button" className="follow-btn follow-btn--secondary" onClick={reset}>
              {t('reset')}
            </button>
            <button
              type="button"
              className="follow-btn follow-btn--allons-y"
              onClick={() => triggerBurst(allonsYMeme)}
              title={t('allonsY')}
            >
              {t('allonsY')}
            </button>
            <span className="follow-controls__allez">{t('allez')}</span>
            {progress > 0 && (
              <div className="follow-progress">
                <div className="follow-progress__bar">
                  <div className="follow-progress__fill" style={{ width: `${progress * 100}%` }} />
                </div>
              </div>
            )}
          </div>
        </section>

        <aside className="sidebar">
          <YellowJerseyCard currentStage={currentStage?.number ?? 4} />
          <MemeRail onMemeClick={handleMemeClick} />
          <section className="clip-studio-panel">
            <h3>✂️ Clip &amp; Share</h3>
            <div id="clip-library" className="clip-library" />
          </section>
          <CityTracker today={TODAY} />
          <GCStandings />
          <StageTimeline
            stages={stages}
            selectedStage={selectedStage}
            onSelectStage={setSelectedStage}
            today={TODAY}
          />
        </aside>
      </main>

      <footer className="footer">
        <p>
          {currentStage
            ? t('footerStage', {
                n: currentStage.number,
                start: city(currentStage.start.name),
                finish: city(currentStage.finish.name),
                distance: currentStage.distance,
                type: stageTypeLabel(currentStage.type),
              })
            : ''}
        </p>
        <p className="footer__flair" key={footerMeme}>{footerMeme}</p>
      </footer>
    </div>
  );
}