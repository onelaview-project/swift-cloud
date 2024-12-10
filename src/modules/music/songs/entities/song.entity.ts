import { UUID } from 'src/core/types/uuid';

type MonthlyStatisticKey = '2024-06' | '2024-07' | '2024-08';

export interface Song {
  id: UUID;
  title: string;
  artist: string;
  writers: string[];
  album: string;
  year: number;
  monthlyPlayCounts: Record<MonthlyStatisticKey, number>;
}
