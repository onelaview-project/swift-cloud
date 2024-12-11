import { Injectable } from '@nestjs/common';
import { MonthlyPeriodStatisticsDatabase } from './monthly-period-statistics.database';
import { IAnalyticsRepository } from '../interfaces/analytics-repository.interface';
import { SongStatisticValuePoint } from '../../entities/song-statistic-value-point.entity';
import { AlbumStatisticValuePoint } from '../../entities/album-statistic-value-point.entity';

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository {
  constructor(
    private readonly monthlyPeriodStatisticsDatabase: MonthlyPeriodStatisticsDatabase,
  ) {}

  #getYearMonthStringFromDate(date: Date): string {
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
  }

  async listMostPlayedSongIdsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<SongStatisticValuePoint[]> {
    const key = `${this.#getYearMonthStringFromDate(from)}:${this.#getYearMonthStringFromDate(to)}`;
    return (
      this.monthlyPeriodStatisticsDatabase.monthyPeriodStatistics[key]
        ?.mostPlayedSongs ?? []
    );
  }

  async listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<AlbumStatisticValuePoint[]> {
    const key = `${this.#getYearMonthStringFromDate(from)}:${this.#getYearMonthStringFromDate(to)}`;
    return (
      this.monthlyPeriodStatisticsDatabase.monthyPeriodStatistics[key]
        ?.mostPlayedAlbums ?? []
    );
  }
}
