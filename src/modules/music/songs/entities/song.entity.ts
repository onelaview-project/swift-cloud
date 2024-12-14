import { ID } from 'src/core/types/uuid';

export interface Song {
  id: ID;
  title: string;
  artist: string;
  writers: string[];
  album: string;
  year: number;
  monthlyPlayCounts: Map<string, number>;
}
