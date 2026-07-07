import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Tooltip, useMap, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { Stage } from '../types';
import { getFullRoute, getStageStatus, getYellowPath } from '../data/stages';
import { useI18n } from '../i18n/I18nContext';
import { OSM_TILE_LAYERS, reverseGeocodeOsm, type OsmPlace } from '../services/osm';

interface TourMapProps {
  stages: Stage[];
  selectedStage: number | null;
  followPosition: [number, number] | null;
  osmFocus: OsmPlace | null;
  today?: Date;
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.2 });
  }, [map, center, zoom]);
  return null;
}

function OsmFocusMarker({ place }: { place: OsmPlace }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([place.lat, place.lng], 11, { duration: 1 });
  }, [map, place]);

  const icon = L.divIcon({
    className: 'osm-pin',
    html: '<div class="osm-pin__dot">📍</div>',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });

  return (
    <Marker position={[place.lat, place.lng]} icon={icon}>
      <Popup>
        <strong>{place.name}</strong>
        <br />
        <small>{place.displayName}</small>
      </Popup>
    </Marker>
  );
}

const stageColors: Record<string, string> = {
  completed: '#FFD700',
  current: '#FF6B00',
  upcoming: '#4a5568',
  rest: '#718096',
};

export function TourMap({ stages, selectedStage, followPosition, osmFocus, today = new Date() }: TourMapProps) {
  const { locale, city, t, statusLabel } = useI18n();
  const yellowPath = useMemo(() => getYellowPath(today), [today]);
  const fullRoute = useMemo(() => getFullRoute(), []);
  const [osmPlaceName, setOsmPlaceName] = useState<string | null>(null);

  const tileLayer = locale === 'fr' ? OSM_TILE_LAYERS.france : OSM_TILE_LAYERS.standard;

  const focusStage = stages.find((s) => s.number === selectedStage);
  const mapCenter: [number, number] = osmFocus
    ? [osmFocus.lat, osmFocus.lng]
    : focusStage
      ? [(focusStage.start.lat + focusStage.finish.lat) / 2, (focusStage.start.lng + focusStage.finish.lng) / 2]
      : followPosition ?? [44.5, 2.5];
  const mapZoom = osmFocus ? 11 : focusStage ? 8 : 6;

  const racingStages = stages.filter((s) => s.type !== 'rest');

  useEffect(() => {
    if (!followPosition) {
      setOsmPlaceName(null);
      return;
    }
    let cancelled = false;
    reverseGeocodeOsm(followPosition[0], followPosition[1], locale).then((name) => {
      if (!cancelled) setOsmPlaceName(name);
    });
    return () => { cancelled = true; };
  }, [followPosition, locale]);

  return (
    <div className="tour-map">
      <MapContainer center={[44.5, 2.5]} zoom={6} className="map-container" scrollWheelZoom>
        <TileLayer
          attribution={tileLayer.attribution}
          url={tileLayer.url}
          maxZoom={tileLayer.maxZoom}
          {...('subdomains' in tileLayer ? { subdomains: tileLayer.subdomains } : {})}
        />
        <MapController center={mapCenter} zoom={mapZoom} />

        <Polyline
          positions={fullRoute}
          pathOptions={{ color: '#4a5568', weight: 3, opacity: 0.45, dashArray: '8 12' }}
        />

        {yellowPath.length > 1 && (
          <Polyline
            positions={yellowPath}
            pathOptions={{ color: '#FFD700', weight: 5, opacity: 0.9 }}
          />
        )}

        {racingStages.map((stage) => {
          const status = getStageStatus(stage, today);
          const color = stageColors[status];
          const isSelected = selectedStage === stage.number;

          return (
            <CircleMarker
              key={`finish-${stage.number}`}
              center={[stage.finish.lat, stage.finish.lng]}
              radius={isSelected ? 12 : status === 'current' ? 10 : 7}
              pathOptions={{
                color: isSelected ? '#fff' : color,
                fillColor: color,
                fillOpacity: status === 'upcoming' ? 0.4 : 0.9,
                weight: isSelected ? 3 : 2,
              }}
            >
              <Tooltip direction="top" offset={[0, -8]} opacity={0.95}>
                <strong>{t('stage')} {stage.number}</strong>
                <br />
                {city(stage.start.name)} → {city(stage.finish.name)}
                <br />
                {stage.distance} km · {statusLabel(status)}
              </Tooltip>
            </CircleMarker>
          );
        })}

        {followPosition && (
          <CircleMarker
            center={followPosition}
            radius={14}
            pathOptions={{
              color: '#1a1a2e',
              fillColor: '#FFD700',
              fillOpacity: 1,
              weight: 3,
            }}
          >
            <Tooltip permanent direction="right" offset={[12, 0]} className="yellow-marker-tooltip">
              🟡 {t('maillotJaune')}
              {osmPlaceName && (
                <>
                  <br />
                  <small>{t('osmLookup')}: {osmPlaceName}</small>
                </>
              )}
            </Tooltip>
          </CircleMarker>
        )}

        {osmFocus && <OsmFocusMarker place={osmFocus} />}
      </MapContainer>
      <div className="map-osm-badge">
        <a href="https://www.openstreetmap.org/" target="_blank" rel="noopener noreferrer">
          {t('mapAttribution')}
        </a>
      </div>
    </div>
  );
}