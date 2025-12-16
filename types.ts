export enum FireLevel {
  Normal = 0,
  Warning = 1,
  Burning = 2,
  Severe = 3,
  Critical = 4
}

export interface BuildingData {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface SimulationEvent {
  minute: number;
  description: string;
  affectedBuildings: Record<string, FireLevel>;
}