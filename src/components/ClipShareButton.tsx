interface ClipShareButtonProps {
  text: string;
  announcerName?: string;
  className?: string;
}

export function ClipShareButton({
  text,
  announcerName = 'Le Tour',
  className = 'clip-studio-btn',
}: ClipShareButtonProps) {
  const handleClick = () => {
    const cs = (window as Window & { ClipStudio?: { open: (l: object) => void; makeLine: (t: string, n: string, a: string) => object } }).ClipStudio;
    if (!cs) return;
    cs.open(cs.makeLine(text, announcerName, 'fr'));
  };

  return (
    <button type="button" className={className} onClick={handleClick} title="Clip & share" aria-label="Clip audio">
      ✂️
    </button>
  );
}