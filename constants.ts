import { BuildingData, SimulationEvent, FireLevel } from './types';

// Approximate schematic layout of Wang Fuk Court relative positions
// Wang Cheong is central source.
// Wang Tai and Wang Kin are immediate neighbors.
export const BUILDINGS: BuildingData[] = [
  { id: 'wang-cheong', name: '宏昌閣 (Wang Cheong)', x: 400, y: 300, width: 60, height: 60, rotation: 0 }, // Center
  { id: 'wang-tai', name: '宏泰閣 (Wang Tai)', x: 300, y: 250, width: 60, height: 60, rotation: -15 }, // Left Neighbor
  { id: 'wang-kin', name: '宏建閣 (Wang Kin)', x: 500, y: 250, width: 60, height: 60, rotation: 15 }, // Right Neighbor
  { id: 'wang-yan', name: '宏仁閣 (Wang Yan)', x: 250, y: 350, width: 60, height: 60, rotation: -30 }, 
  { id: 'wang-dao', name: '宏道閣 (Wang Dao)', x: 550, y: 350, width: 60, height: 60, rotation: 30 },
  { id: 'wang-fuk', name: '宏福閣 (Wang Fuk)', x: 350, y: 150, width: 60, height: 60, rotation: 0 },
  { id: 'wang-shing', name: '宏盛閣 (Wang Shing)', x: 450, y: 150, width: 60, height: 60, rotation: 0 },
  { id: 'wang-chi', name: '宏志閣 (Wang Chi)', x: 650, y: 400, width: 60, height: 60, rotation: 45 }, // Far away, safe
];

export const START_TIME_HOUR = 14;
export const START_TIME_MINUTE = 51;

export const SIMULATION_EVENTS: SimulationEvent[] = [
  {
    minute: 0,
    description: "火警於下午 2時51分 發生，起火源頭為宏昌閣。",
    affectedBuildings: {
      'wang-cheong': FireLevel.Burning,
    }
  },
  {
    minute: 10,
    description: "火勢加劇，宏昌閣升為三級火，開始波及鄰近單位。",
    affectedBuildings: {
      'wang-cheong': FireLevel.Severe,
      'wang-tai': FireLevel.Warning,
      'wang-kin': FireLevel.Warning,
    }
  },
  {
    minute: 20,
    description: "受風向影響，火勢蔓延至旁邊的宏泰閣及宏建閣。",
    affectedBuildings: {
      'wang-cheong': FireLevel.Critical,
      'wang-tai': FireLevel.Burning,
      'wang-kin': FireLevel.Burning,
    }
  },
  {
    minute: 40,
    description: "火勢失控，升為五級火警。濃煙波及宏仁閣、宏道閣及宏福閣。",
    affectedBuildings: {
      'wang-cheong': FireLevel.Critical,
      'wang-tai': FireLevel.Severe,
      'wang-kin': FireLevel.Severe,
      'wang-yan': FireLevel.Burning,
      'wang-dao': FireLevel.Burning,
      'wang-fuk': FireLevel.Burning,
    }
  },
  {
    minute: 60,
    description: "共有6座大廈受災。宏志閣因位置較遠，未受嚴重波及。",
    affectedBuildings: {
      'wang-cheong': FireLevel.Critical,
      'wang-tai': FireLevel.Severe,
      'wang-kin': FireLevel.Severe,
      'wang-yan': FireLevel.Severe,
      'wang-dao': FireLevel.Severe,
      'wang-fuk': FireLevel.Severe,
      'wang-shing': FireLevel.Warning, // Smoke
      'wang-chi': FireLevel.Normal,
    }
  }
];

export const TOTAL_DURATION_MINUTES = 70;
