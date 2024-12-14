import { Injectable } from '@nestjs/common';
import { MonthlyPeriodStatisticsDatabase } from './monthly-period-statistics.database';
import { IAnalyticsRepository } from '../public-interfaces/analytics-repository.interface';
import { SongStatisticValuePoint } from '../../entities/song-statistic-value-point.entity';
import { AlbumStatisticValuePoint } from '../../entities/album-statistic-value-point.entity';

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository {
  constructor(
    private readonly monthlyPeriodStatisticsDatabase: MonthlyPeriodStatisticsDatabase,
  ) {}

  #capDate(date: Date): Date {
    const minDate = new Date('2024-06-01');
    const maxDate = new Date('2024-08-01');

    return date < minDate ? minDate : date > maxDate ? maxDate : date;
  }

  #getYearMonthStringFromDate(date: Date): string {
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
  }

  async listMostPlayedSongIdsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<SongStatisticValuePoint[]> {
    from = this.#capDate(from);
    to = this.#capDate(to);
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
    from = this.#capDate(from);
    to = this.#capDate(to);
    const key = `${this.#getYearMonthStringFromDate(from)}:${this.#getYearMonthStringFromDate(to)}`;
    return (
      this.monthlyPeriodStatisticsDatabase.monthyPeriodStatistics[key]
        ?.mostPlayedAlbums ?? []
    );
  }
}
