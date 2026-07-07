import { useEffect, useState } from 'react';
import type { Meme } from '../data/memes';
import { getMemeShout } from '../data/memes';
import { useI18n } from '../i18n/I18nContext';
import { ClipShareButton } from './ClipShareButton';

interface MemeBurstProps {
  meme: Meme | null;
  onDone: () => void;
}

export function MemeBurst({ meme, onDone }: MemeBurstProps) {
  const { locale } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!meme) return;
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 400);
    }, 2200);
    return () => clearTimeout(timer);
  }, [meme, onDone]);

  if (!meme || !visible) return null;

  const shout = getMemeShout(meme, locale);
  const isDoctor = meme.id === 'allons-y' || meme.id === 'i-am-yellow';

  return (
    <div className={`meme-burst ${isDoctor ? 'meme-burst--doctor' : ''}`} role="status" aria-live="polite">
      <div className="meme-burst__backdrop" />
      <div className="meme-burst__content">
        <span className="meme-burst__emoji">{meme.emoji}</span>
        <p className="meme-burst__shout">{shout}</p>
        <span className="meme-burst__source">— {meme.source}</span>
        <ClipShareButton text={shout} announcerName={meme.source} />
      </div>
    </div>
  );
}