import { Inject, Injectable } from '@nestjs/common';
import { SongsService } from '../songs/songs.service';
import { Song } from '../songs/entities/song.entity';
import { IAnalyticsRepository } from './repositories/public-interfaces/analytics-repository.interface';

export type ListMostPlayedSongsByMonthPeriodResponse = {
  song: Song;
  playCount: number;
}[];

export type ListMostPlayedAlbumsByMonthPeriodResponse = {
  album: string;
  playCount: number;
}[];

@Injectable()
export class AnalyticsService {
  constructor(
    @Inject('IAnalyticsRepository')
    private readonly analyticsRepository: IAnalyticsRepository,
    private readonly songsService: SongsService,
  ) {}

  async listMostPlayedSongsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    if (from > to) {
      throw new Error('Invalid date range');
    }

    const mostPlayedStat =
      await this.analyticsRepository.listMostPlayedSongIdsByMonthPeriod(
        from,
        to,
      );

    const result = await Promise.all(
      mostPlayedStat.map(async (stat) => {
        const song = await this.songsService.getSongById(stat.songId);
        return {
          song,
          playCount: stat.value,
        };
      }),
    );

    return result;
  }

  async listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse> {
    if (from > to) {
      throw new Error('Invalid date range');
    }

    const mostPlayedStat =
      await this.analyticsRepository.listMostPlayedAlbumsByMonthPeriod(
        from,
        to,
      );

    return mostPlayedStat.map((stat) => {
      return {
        album: stat.album,
        playCount: stat.value,
      };
    });
  }
}
