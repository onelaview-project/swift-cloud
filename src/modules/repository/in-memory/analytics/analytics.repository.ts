import { Inject, Injectable } from '@nestjs/common';
import {
  IAnalyticsRepository,
  ListMostPlayedAlbumsByMonthPeriodResponse,
  ListMostPlayedSongsByMonthPeriodResponse,
} from '../../public-interfaces/analytics-repository.interface';
import { MonthlyPeriodStatisticsDatabase } from './monthly-period-statistics.database';
import { SongsRepository } from '../songs/songs.repository';
import { SongStatisticValuePoint } from 'src/modules/music/analytics/entities/song-statistic-value-point.entity';
import { AlbumStatisticValuePoint } from 'src/modules/music/analytics/entities/album-statistic-value-point.entity';

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository {
  readonly #monthlyPeriodStatisticsDatabase: MonthlyPeriodStatisticsDatabase =
    MonthlyPeriodStatisticsDatabase.createOrGetInstance();

  constructor(
    @Inject('ISongsRepository')
    private readonly songsRepository: SongsRepository,
  ) {}

  #capDate(date: Date): Date {
    const minDate = new Date('2024-06-01');
    const maxDate = new Date('2024-08-01');

    return date < minDate ? minDate : date > maxDate ? maxDate : date;
  }

  #getYearMonthStringFromDate(date: Date): string {
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
  }

  async listMostPlayedSongsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number = 10,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    from = this.#capDate(from);
    to = this.#capDate(to);
    const key = `${this.#getYearMonthStringFromDate(from)}:${this.#getYearMonthStringFromDate(to)}`;
    const valuePoints: SongStatisticValuePoint[] =
      this.#monthlyPeriodStatisticsDatabase.monthyPeriodStatistics[key]
        ?.mostPlayedSongs ?? [];

    const limitedValuePoints = valuePoints.slice(0, limit);

    return Promise.all(
      limitedValuePoints.map(async (valuePoint) => {
        return {
          song: await this.songsRepository.getSongById(valuePoint.songId),
          playCount: valuePoint.value,
        };
      }),
    );
  }

  async listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number = 10,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse> {
    from = this.#capDate(from);
    to = this.#capDate(to);
    const key = `${this.#getYearMonthStringFromDate(from)}:${this.#getYearMonthStringFromDate(to)}`;
    const mostPlayedAlbums: AlbumStatisticValuePoint[] | undefined =
      this.#monthlyPeriodStatisticsDatabase.monthyPeriodStatistics[key]
        ?.mostPlayedAlbums;

    if (!mostPlayedAlbums) {
      return [];
    }

    return mostPlayedAlbums.slice(0, limit).map((mostPlayedAlbum) => {
      return {
        artist: mostPlayedAlbum.artist,
        album: mostPlayedAlbum.album,
        playCount: mostPlayedAlbum.value,
      };
    });
  }
}
