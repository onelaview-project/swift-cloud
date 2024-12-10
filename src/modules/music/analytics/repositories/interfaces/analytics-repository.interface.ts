import { SongStatisticValuePoint } from '../../entities/song-statistic-value-point.entity';

export interface IAnalyticsRepository {
  listMostPlayedSongIdsByMonthPeriod(
    fromMonth: Date,
    toMonth: Date,
  ): Promise<SongStatisticValuePoint[]>;
}
