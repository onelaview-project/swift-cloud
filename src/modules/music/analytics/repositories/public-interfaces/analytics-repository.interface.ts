import { AlbumStatisticValuePoint } from '../../entities/album-statistic-value-point.entity';
import { SongStatisticValuePoint } from '../../entities/song-statistic-value-point.entity';

export interface IAnalyticsRepository {
  listMostPlayedSongIdsByMonthPeriod(
    fromMonth: Date,
    toMonth: Date,
  ): Promise<SongStatisticValuePoint[]>;

  listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<AlbumStatisticValuePoint[]>;
}
