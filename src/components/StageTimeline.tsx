import type { Stage } from '../types';
import { getStageStatus } from '../data/stages';
import { useI18n } from '../i18n/I18nContext';

interface StageTimelineProps {
  stages: Stage[];
  selectedStage: number | null;
  onSelectStage: (num: number | null) => void;
  today?: Date;
}

const typeIcons: Record<string, string> = {
  flat: '━',
  hilly: '⌒',
  mountain: '▲',
  ttt: '⏱',
  itt: '⏱',
  rest: '☕',
};

export function StageTimeline({ stages, selectedStage, onSelectStage, today = new Date() }: StageTimelineProps) {
  const { t, city, stageTypeLabel } = useI18n();

  return (
    <div className="stage-timeline">
      <h3 className="panel-title">{t('stages')}</h3>
      <div className="stage-list">
        {stages.map((stage) => {
          const status = getStageStatus(stage, today);
          const isRest = stage.type === 'rest';
          const isSelected = !isRest && selectedStage === stage.number;

          return (
            <button
              key={`${stage.date}-${stage.number}`}
              type="button"
              className={`stage-item stage-item--${status} ${isSelected ? 'stage-item--selected' : ''}`}
              onClick={() => !isRest && onSelectStage(isSelected ? null : stage.number)}
              disabled={isRest}
            >
              <div className="stage-item__left">
                {isRest ? (
                  <span className="stage-item__num stage-item__num--rest">—</span>
                ) : (
                  <span className="stage-item__num">{stage.number}</span>
                )}
                <span className="stage-item__type" title={stageTypeLabel(stage.type)}>
                  {typeIcons[stage.type]}
                </span>
              </div>
              <div className="stage-item__body">
                {isRest ? (
                  <span className="stage-item__route">{t('restDay')} · {city(stage.start.name)}</span>
                ) : (
                  <>
                    <span className="stage-item__route">
                      {city(stage.start.name)} → {city(stage.finish.name)}
                    </span>
                    <span className="stage-item__meta">
                      {stage.distance} km
                      {stage.winner && ` · ${stage.winner}`}
                    </span>
                  </>
                )}
              </div>
              {status === 'current' && <span className="stage-item__live">{t('live')}</span>}
              {status === 'completed' && <span className="stage-item__done">✓</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}