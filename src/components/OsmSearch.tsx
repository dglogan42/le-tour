import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { searchOsmPlaces, type OsmPlace } from '../services/osm';

interface OsmSearchProps {
  onSelectPlace: (place: OsmPlace) => void;
}

export function OsmSearch({ onSelectPlace }: OsmSearchProps) {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<OsmPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const search = useCallback(
    async (q: string) => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const { places } = await searchOsmPlaces(q, locale);
        setResults(places);
        setOpen(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [locale],
  );

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(query), 400);
    return () => clearTimeout(debounceRef.current);
  }, [query, search]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSelect = (place: OsmPlace) => {
    onSelectPlace(place);
    setQuery(place.name);
    setOpen(false);
  };

  return (
    <div className="osm-search" ref={wrapperRef}>
      <div className="osm-search__input-wrap">
        <span className="osm-search__icon" aria-hidden>🗺</span>
        <input
          type="search"
          className="osm-search__input"
          placeholder={t('searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
        />
        {loading && <span className="osm-search__spinner" aria-hidden>…</span>}
      </div>
      <span className="osm-search__hint">{t('searchHint')}</span>
      {open && results.length > 0 && (
        <ul className="osm-search__results" role="listbox">
          {results.map((place) => (
            <li key={place.placeId}>
              <button
                type="button"
                className="osm-search__result"
                role="option"
                onClick={() => handleSelect(place)}
              >
                <strong>{place.name}</strong>
                <span>{place.displayName}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}