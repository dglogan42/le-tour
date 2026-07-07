import type { GCRider, YellowJerseyHolder } from '../types';

export const yellowJersey: YellowJerseyHolder = {
  rider: 'Tadej Pogačar',
  team: 'UAE Team Emirates-XRG',
  country: 'Slovenia',
  sinceStage: 3,
  time: '8:46:55',
};

export const yellowJerseyHistory: { stage: number; rider: string; team: string; city: string }[] = [
  { stage: 1, rider: 'Jonas Vingegaard', team: 'Visma–Lease a Bike', city: 'Barcelona' },
  { stage: 2, rider: 'Jonas Vingegaard', team: 'Visma–Lease a Bike', city: 'Barcelona' },
  { stage: 3, rider: 'Tadej Pogačar', team: 'UAE Team Emirates-XRG', city: 'Les Angles' },
];

export const gcStandings: GCRider[] = [
  { position: 1, rider: 'Tadej Pogačar', team: 'UAE Team Emirates-XRG', country: 'Slovenia', time: '8:46:55', gap: '—' },
  { position: 2, rider: 'Jonas Vingegaard', team: 'Visma–Lease a Bike', country: 'Denmark', time: '8:46:55', gap: '+0:00' },
  { position: 3, rider: 'Remco Evenepoel', team: 'Red Bull-Bora-Hansgrohe', country: 'Belgium', time: '8:47:18', gap: '+0:23' },
  { position: 4, rider: 'Isaac del Toro', team: 'UAE Team Emirates-XRG', country: 'Mexico', time: '8:47:19', gap: '+0:24' },
  { position: 5, rider: 'Juan Ayuso', team: 'Lidl-Trek', country: 'Spain', time: '8:47:22', gap: '+0:27' },
  { position: 6, rider: 'Paul Seixas', team: 'Decathlon CMA CGM', country: 'France', time: '8:47:43', gap: '+0:48' },
  { position: 7, rider: 'Florian Lipowitz', team: 'Red Bull-Bora-Hansgrohe', country: 'Germany', time: '8:47:48', gap: '+0:53' },
  { position: 8, rider: 'Lenny Martinez', team: 'Bahrain Victorious', country: 'France', time: '8:48:04', gap: '+1:09' },
  { position: 9, rider: 'Tobias Halland Johannessen', team: 'Uno-X Mobility', country: 'Norway', time: '8:48:06', gap: '+1:11' },
  { position: 10, rider: 'Ilan Van Wilder', team: 'Soudal-QuickStep', country: 'Belgium', time: '8:48:12', gap: '+1:17' },
];

export const countryFlags: Record<string, string> = {
  Slovenia: '🇸🇮',
  Denmark: '🇩🇰',
  Belgium: '🇧🇪',
  Mexico: '🇲🇽',
  Spain: '🇪🇸',
  France: '🇫🇷',
  Germany: '🇩🇪',
  Norway: '🇳🇴',
  Netherlands: '🇳🇱',
};