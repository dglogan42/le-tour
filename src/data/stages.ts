import type { Stage } from '../types';

export const TOUR_START = '2026-07-04';
export const TOUR_END = '2026-07-26';
export const TOTAL_DISTANCE = 3320.7;

export const stages: Stage[] = [
  {
    number: 1,
    date: '2026-07-04',
    start: { name: 'Barcelona', lat: 41.3826, lng: 2.1771, country: 'Spain' },
    finish: { name: 'Barcelona', lat: 41.3826, lng: 2.1771, country: 'Spain' },
    distance: 19.6,
    type: 'ttt',
    winner: 'Visma–Lease a Bike',
    winnerTeam: 'Visma–Lease a Bike',
  },
  {
    number: 2,
    date: '2026-07-05',
    start: { name: 'Tarragona', lat: 41.1189, lng: 1.2445, country: 'Spain' },
    finish: { name: 'Barcelona', lat: 41.3826, lng: 2.1771, country: 'Spain' },
    distance: 168.5,
    type: 'hilly',
    winner: 'Isaac del Toro',
    winnerTeam: 'UAE Team Emirates-XRG',
  },
  {
    number: 3,
    date: '2026-07-06',
    start: { name: 'Granollers', lat: 41.608, lng: 2.2877, country: 'Spain' },
    finish: { name: 'Les Angles', lat: 42.5789, lng: 2.0089, country: 'France' },
    distance: 195.9,
    type: 'mountain',
    winner: 'Tadej Pogačar',
    winnerTeam: 'UAE Team Emirates-XRG',
  },
  {
    number: 4,
    date: '2026-07-07',
    start: { name: 'Carcassonne', lat: 43.2128, lng: 2.3537, country: 'France' },
    finish: { name: 'Foix', lat: 42.964, lng: 1.6053, country: 'France' },
    distance: 181.9,
    type: 'hilly',
  },
  {
    number: 5,
    date: '2026-07-08',
    start: { name: 'Lannemezan', lat: 43.1197, lng: 0.337, country: 'France' },
    finish: { name: 'Pau', lat: 43.2951, lng: -0.3708, country: 'France' },
    distance: 158.3,
    type: 'flat',
  },
  {
    number: 6,
    date: '2026-07-09',
    start: { name: 'Pau', lat: 43.2951, lng: -0.3708, country: 'France' },
    finish: { name: 'Gavarnie-Gèdre', lat: 42.9177, lng: -0.0094, country: 'France' },
    distance: 186.2,
    type: 'mountain',
  },
  {
    number: 7,
    date: '2026-07-10',
    start: { name: 'Hagetmau', lat: 43.6628, lng: -0.5944, country: 'France' },
    finish: { name: 'Bordeaux', lat: 44.8378, lng: -0.5792, country: 'France' },
    distance: 175.1,
    type: 'flat',
  },
  {
    number: 8,
    date: '2026-07-11',
    start: { name: 'Périgueux', lat: 45.1843, lng: 0.7214, country: 'France' },
    finish: { name: 'Bergerac', lat: 44.8528, lng: 0.4819, country: 'France' },
    distance: 180.4,
    type: 'flat',
  },
  {
    number: 9,
    date: '2026-07-12',
    start: { name: 'Malemort', lat: 45.1428, lng: 1.4019, country: 'France' },
    finish: { name: 'Ussel', lat: 45.5497, lng: 2.3117, country: 'France' },
    distance: 185.5,
    type: 'hilly',
  },
  {
    number: 0,
    date: '2026-07-13',
    start: { name: 'Cantal', lat: 45.0333, lng: 2.5833, country: 'France' },
    finish: { name: 'Cantal', lat: 45.0333, lng: 2.5833, country: 'France' },
    distance: 0,
    type: 'rest',
  },
  {
    number: 10,
    date: '2026-07-14',
    start: { name: 'Aurillac', lat: 44.9264, lng: 2.4398, country: 'France' },
    finish: { name: 'Le Lioran', lat: 45.0708, lng: 2.7117, country: 'France' },
    distance: 166.6,
    type: 'mountain',
  },
  {
    number: 11,
    date: '2026-07-15',
    start: { name: 'Vichy', lat: 46.1271, lng: 3.425, country: 'France' },
    finish: { name: 'Nevers', lat: 46.9896, lng: 3.159, country: 'France' },
    distance: 161.3,
    type: 'flat',
  },
  {
    number: 12,
    date: '2026-07-16',
    start: { name: 'Magny-Cours', lat: 46.8592, lng: 3.0361, country: 'France' },
    finish: { name: 'Chalon-sur-Saône', lat: 46.7819, lng: 4.8534, country: 'France' },
    distance: 179.1,
    type: 'flat',
  },
  {
    number: 13,
    date: '2026-07-17',
    start: { name: 'Dole', lat: 47.0919, lng: 5.4894, country: 'France' },
    finish: { name: 'Belfort', lat: 47.6376, lng: 6.8628, country: 'France' },
    distance: 205.8,
    type: 'hilly',
  },
  {
    number: 14,
    date: '2026-07-18',
    start: { name: 'Mulhouse', lat: 47.7508, lng: 7.3359, country: 'France' },
    finish: { name: 'Le Markstein', lat: 47.9197, lng: 7.0758, country: 'France' },
    distance: 155.3,
    type: 'mountain',
  },
  {
    number: 15,
    date: '2026-07-19',
    start: { name: 'Champagnole', lat: 46.7447, lng: 5.9097, country: 'France' },
    finish: { name: 'Plateau de Solaison', lat: 46.08, lng: 6.42, country: 'France' },
    distance: 183.9,
    type: 'mountain',
  },
  {
    number: 0,
    date: '2026-07-20',
    start: { name: 'Haute-Savoie', lat: 46.2, lng: 6.65, country: 'France' },
    finish: { name: 'Haute-Savoie', lat: 46.2, lng: 6.65, country: 'France' },
    distance: 0,
    type: 'rest',
  },
  {
    number: 16,
    date: '2026-07-21',
    start: { name: 'Évian-les-Bains', lat: 46.4017, lng: 6.59, country: 'France' },
    finish: { name: 'Thonon-les-Bains', lat: 46.3708, lng: 6.4794, country: 'France' },
    distance: 26.1,
    type: 'itt',
  },
  {
    number: 17,
    date: '2026-07-22',
    start: { name: 'Chambéry', lat: 45.5646, lng: 5.9178, country: 'France' },
    finish: { name: 'Voiron', lat: 45.3627, lng: 5.5917, country: 'France' },
    distance: 174.7,
    type: 'flat',
  },
  {
    number: 18,
    date: '2026-07-23',
    start: { name: 'Voiron', lat: 45.3627, lng: 5.5917, country: 'France' },
    finish: { name: 'Orcières-Merlette', lat: 44.6897, lng: 6.3083, country: 'France' },
    distance: 185.2,
    type: 'mountain',
  },
  {
    number: 19,
    date: '2026-07-24',
    start: { name: 'Gap', lat: 44.5594, lng: 6.0786, country: 'France' },
    finish: { name: "Alpe d'Huez", lat: 45.0936, lng: 6.0697, country: 'France' },
    distance: 127.9,
    type: 'mountain',
  },
  {
    number: 20,
    date: '2026-07-25',
    start: { name: "Le Bourg-d'Oisans", lat: 45.0556, lng: 6.0269, country: 'France' },
    finish: { name: "Alpe d'Huez", lat: 45.0936, lng: 6.0697, country: 'France' },
    distance: 170.9,
    type: 'mountain',
  },
  {
    number: 21,
    date: '2026-07-26',
    start: { name: 'Thoiry', lat: 46.2417, lng: 5.9736, country: 'France' },
    finish: { name: 'Paris', lat: 48.8566, lng: 2.3522, country: 'France' },
    distance: 133,
    type: 'flat',
  },
];

export function getRacingStages(): Stage[] {
  return stages.filter((s) => s.type !== 'rest');
}

export function getCurrentStage(today = new Date()): Stage | undefined {
  const todayStr = today.toISOString().slice(0, 10);
  return stages.find((s) => s.date === todayStr && s.type !== 'rest');
}

export function getCompletedStages(today = new Date()): Stage[] {
  const todayStr = today.toISOString().slice(0, 10);
  return stages.filter((s) => s.type !== 'rest' && s.date < todayStr);
}

export function getStageStatus(stage: Stage, today = new Date()): 'completed' | 'current' | 'upcoming' | 'rest' {
  if (stage.type === 'rest') return 'rest';
  const todayStr = today.toISOString().slice(0, 10);
  if (stage.date < todayStr) return 'completed';
  if (stage.date === todayStr) return 'current';
  return 'upcoming';
}

export function getYellowPath(today = new Date()): [number, number][] {
  const completed = getCompletedStages(today);
  const current = getCurrentStage(today);
  const path: [number, number][] = [];

  for (const stage of completed) {
    if (path.length === 0) {
      path.push([stage.start.lat, stage.start.lng]);
    }
    path.push([stage.finish.lat, stage.finish.lng]);
  }

  if (current) {
    if (path.length === 0) {
      path.push([current.start.lat, current.start.lng]);
    } else {
      const last = path[path.length - 1];
      if (last[0] !== current.start.lat || last[1] !== current.start.lng) {
        path.push([current.start.lat, current.start.lng]);
      }
    }
  }

  return path;
}

export function getFullRoute(): [number, number][] {
  const path: [number, number][] = [];
  for (const stage of getRacingStages()) {
    if (path.length === 0) {
      path.push([stage.start.lat, stage.start.lng]);
    }
    path.push([stage.finish.lat, stage.finish.lng]);
  }
  return path;
}

export function getVisitedCities(today = new Date()): string[] {
  const completed = getCompletedStages(today);
  const current = getCurrentStage(today);
  const visited: string[] = [];

  for (const stage of completed) {
    if (!visited.includes(stage.start.name)) visited.push(stage.start.name);
    if (!visited.includes(stage.finish.name)) visited.push(stage.finish.name);
  }

  if (current && !visited.includes(current.start.name)) {
    visited.push(current.start.name);
  }

  return visited;
}

export function formatStageType(type: Stage['type']): string {
  const labels: Record<Stage['type'], string> = {
    flat: 'Flat',
    hilly: 'Hilly',
    mountain: 'Mountain',
    ttt: 'Team Time Trial',
    itt: 'Individual Time Trial',
    rest: 'Rest Day',
  };
  return labels[type];
}