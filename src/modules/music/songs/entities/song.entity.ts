import { ID } from 'src/core/types/uuid.type';

export class Song {
  id: ID;
  title: string;
  artist: string;
  writers: string[];
  album: string;
  year: number;
  monthlyPlayCounts: Record<string, number>;

  constructor(
    id: ID,
    title: string,
    artist: string,
    writers: string[],
    album: string,
    year: number,
    monthlyPlayCounts: Record<string, number>,
  ) {
    this.id = id;
    this.title = title;
    this.artist = artist;
    this.writers = writers;
    this.album = album;
    this.year = year;
    this.monthlyPlayCounts = monthlyPlayCounts;
  }
}
