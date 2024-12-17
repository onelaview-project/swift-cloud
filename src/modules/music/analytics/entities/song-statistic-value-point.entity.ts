import { ID } from 'src/core/types/uuid.type';

// refactor this into a real class
export interface SongStatisticValuePoint {
  songId: ID;
  value: number;
}
