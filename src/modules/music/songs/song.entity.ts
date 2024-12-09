import { UUID } from 'src/core/types/uuid';

export class Song {
  id: UUID;
  title: string;
  artist: string;
  writers: string[];
  album: string;
  year: number;
  monthlyPlayCounts: {
    [key: string]: number;
  };
}
