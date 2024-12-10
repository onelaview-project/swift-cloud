import * as util from 'util';
import { SongStatisticValuePoint } from 'src/modules/music/analytics/entities/song-statistic-value-point.entity';
import { Song } from '../../../songs/entities/song.entity';
import { AlbumStatisticValuePoint } from 'src/modules/music/analytics/entities/album-statistic-value-point.entity';

type MonthlyPeriodStatisticKey =
  | '2024-06:2024-06'
  | '2024-06:2024-07'
  | '2024-06:2024-08'
  | '2024-07:2024-07'
  | '2024-07:2024-08'
  | '2024-08:2024-08';

interface MonthlyPeriodStatistics {
  mostPlayedSongs: SongStatisticValuePoint[];
  mostPlayedAlbums: AlbumStatisticValuePoint[];
}

export class MonthlyPeriodStatisticsDatabase {
  #monthyPeriodStatistics: Partial<
    Record<MonthlyPeriodStatisticKey, MonthlyPeriodStatistics>
  > = {};

  get monthyPeriodStatistics(): Partial<
    Record<MonthlyPeriodStatisticKey, MonthlyPeriodStatistics>
  > {
    return this.#monthyPeriodStatistics;
  }

  ingestSongAndCalculateStatistics(song: Song) {
    const monthlyPlayCounts = Object.entries(song.monthlyPlayCounts);

    for (
      let outerIndex = 0;
      outerIndex < monthlyPlayCounts.length;
      outerIndex++
    ) {
      for (let innerIndex = 0; innerIndex <= outerIndex; innerIndex++) {
        let accumulatedPlays = 0;
        for (let i = innerIndex; i <= outerIndex; i++) {
          accumulatedPlays += monthlyPlayCounts[i][1];
        }

        const from = monthlyPlayCounts[innerIndex][0];
        const to = monthlyPlayCounts[outerIndex][0];

        const monthlyPeriodKey = `${from}:${to}` as MonthlyPeriodStatisticKey;

        if (!(monthlyPeriodKey in this.#monthyPeriodStatistics)) {
          this.#monthyPeriodStatistics[monthlyPeriodKey] = {
            mostPlayedSongs: [],
            mostPlayedAlbums: [],
          };
        }

        const stats = this.#monthyPeriodStatistics[monthlyPeriodKey];
        stats.mostPlayedSongs.push({
          songId: song.id,
          value: accumulatedPlays,
        });
      }
    }
  }

  finalizeStatistics() {
    util.inspect.defaultOptions = {
      colors: true,
      depth: null,
    };
    for (const stat of Object.values(this.#monthyPeriodStatistics)) {
      stat.mostPlayedSongs.sort((a, b) => b.value - a.value);
    }

    console.log(
      'MonthlyPeriodStatisticsDatabase: Pre-calculated statistics successfully',
    );
    // console.debug({ '#monthyPeriodStatistics': this.#monthyPeriodStatistics });
  }
}
