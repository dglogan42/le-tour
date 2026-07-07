export type StageType = 'flat' | 'hilly' | 'mountain' | 'ttt' | 'itt' | 'rest';

export interface City {
  name: string;
  lat: number;
  lng: number;
  country?: string;
}

export interface Stage {
  number: number;
  date: string;
  start: City;
  finish: City;
  distance: number;
  type: StageType;
  winner?: string;
  winnerTeam?: string;
}

export interface YellowJerseyHolder {
  rider: string;
  team: string;
  country: string;
  sinceStage: number;
  time: string;
  gap?: string;
}

export interface GCRider {
  position: number;
  rider: string;
  team: string;
  country: string;
  time: string;
  gap: string;
}

export type StageStatus = 'completed' | 'current' | 'upcoming' | 'rest';