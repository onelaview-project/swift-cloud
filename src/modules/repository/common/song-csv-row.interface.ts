import { ID } from 'src/core/types/uuid.type';

export interface SongCsvRow {
  Id: ID;
  Song: string;
  Artist: string;
  Writer: string;
  Album: string;
  Year: string;
  'Plays - June': string;
  'Plays - July': string;
  'Plays - August': string;
}
