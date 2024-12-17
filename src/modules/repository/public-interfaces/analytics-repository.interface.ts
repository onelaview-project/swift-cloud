import { Song } from 'src/modules/music/songs/entities/song.entity';

export type ListMostPlayedSongsByMonthPeriodResponse = {
  song: Song;
  playCount: number;
}[];

export type ListMostPlayedAlbumsByMonthPeriodResponse = {
  artist: string;
  album: string;
  playCount: number;
}[];

export interface IAnalyticsRepository {
  listMostPlayedSongsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse>;

  listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse>;
}
