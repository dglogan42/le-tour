import { useCallback, useEffect, useRef, useState } from 'react';

export function useFollowYellow(path: [number, number][], speed = 0.003) {
  const [following, setFollowing] = useState(false);
  const [progress, setProgress] = useState(0);
  const frameRef = useRef<number>(0);

  const position = interpolatePath(path, progress);

  const start = useCallback(() => {
    setFollowing(true);
    setProgress(0);
  }, []);

  const stop = useCallback(() => {
    setFollowing(false);
    cancelAnimationFrame(frameRef.current);
  }, []);

  const reset = useCallback(() => {
    setProgress(0);
    setFollowing(false);
    cancelAnimationFrame(frameRef.current);
  }, []);

  useEffect(() => {
    if (!following || path.length < 2) return;

    const animate = () => {
      setProgress((p) => {
        const next = p + speed;
        if (next >= 1) {
          setFollowing(false);
          return 1;
        }
        return next;
      });
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [following, path, speed]);

  return { following, progress, position, start, stop, reset, setProgress };
}

function interpolatePath(path: [number, number][], t: number): [number, number] | null {
  if (path.length === 0) return null;
  if (path.length === 1 || t <= 0) return path[0];
  if (t >= 1) return path[path.length - 1];

  const segments = path.length - 1;
  const scaled = t * segments;
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const clampedIdx = Math.min(idx, segments - 1);

  const [lat1, lng1] = path[clampedIdx];
  const [lat2, lng2] = path[clampedIdx + 1];

  return [lat1 + (lat2 - lat1) * frac, lng1 + (lng2 - lng1) * frac];
}