import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Song as SongModel } from 'src/modules/music/songs/repositories/mongoose/songs.schema';
import {
  IAnalyticsRepository,
  ListMostPlayedAlbumsByMonthPeriodResponse,
  ListMostPlayedSongsByMonthPeriodResponse,
} from '../public-interfaces/analytics-repository.interface';

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository {
  constructor(
    @InjectModel(SongModel.name) private readonly songModel: Model<SongModel>,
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

    const months = [];
    const current = new Date(from);
    while (current <= to) {
      months.push(
        `$monthlyPlayCounts.${this.#getYearMonthStringFromDate(current)}`,
      );
      current.setMonth(current.getMonth() + 1);
    }

    const results = await this.songModel
      .aggregate([
        {
          $set: {
            playCount: {
              $add: months,
            },
          },
        },
        {
          $sort: { playCount: -1, _id: 1 },
        },
      ])
      .limit(limit);

    return results.map((result) => {
      return {
        song: this.songModel.hydrate(result).mapToEntity(),
        playCount: result.playCount,
      };
    });
  }

  async listMostPlayedAlbumsByMonthPeriod(
    from: Date,
    to: Date,
    limit: number = 10,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse> {
    from = this.#capDate(from);
    to = this.#capDate(to);

    const months = [];
    const current = new Date(from);
    while (current <= to) {
      months.push(
        `$monthlyPlayCounts.${this.#getYearMonthStringFromDate(current)}`,
      );
      current.setMonth(current.getMonth() + 1);
    }

    const results = await this.songModel
      .aggregate([
        {
          $set: {
            playCount: {
              $add: months,
            },
          },
        },
        {
          $group: {
            _id: {
              artist: '$artist',
              album: '$album',
            },
            playCount: {
              $sum: '$playCount',
            },
          },
        },
        {
          $sort: { playCount: -1 },
        },
      ])
      .limit(limit);

    return results.map((result) => {
      return {
        artist: result._id.artist,
        album: result._id.album,
        playCount: result.playCount,
      };
    });
  }
}
