import { Inject, Injectable } from '@nestjs/common';
import { SongsService } from '../songs/songs.service';
import { Song } from '../songs/entities/song.entity';
import { IAnalyticsRepository } from '../../repository/public-interfaces/analytics-repository.interface';

export type ListMostPlayedSongsByMonthPeriodResponse = {
  song: Song;
  playCount: number;
}[];

export type ListMostPlayedAlbumsByMonthPeriodResponse = {
  artist: string;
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
    limit: number = 10,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    if (from > to) {
      throw new Error('Invalid date range');
    }

    const mostPlayedStat =
      await this.analyticsRepository.listMostPlayedSongsByMonthPeriod(
        from,
        to,
        limit,
      );

    return mostPlayedStat;
  }

  async listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number = 10,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse> {
    if (from > to) {
      throw new Error('Invalid date range');
    }

    const mostPlayedStat =
      await this.analyticsRepository.listMostPlayedAlbumsByMonthPeriod(
        from,
        to,
        limit,
      );

    return mostPlayedStat.map((stat) => {
      return {
        artist: stat.artist,
        album: stat.album,
        playCount: stat.playCount,
      };
    });
  }
}
