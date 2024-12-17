import * as util from 'util';
import { SongStatisticValuePoint } from 'src/modules/music/analytics/entities/song-statistic-value-point.entity';
import { AlbumStatisticValuePoint } from 'src/modules/music/analytics/entities/album-statistic-value-point.entity';
import { Song } from 'src/modules/music/songs/entities/song.entity';

// Combination of all posible month periods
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
  // Store the statistics for each month period
  readonly #monthyPeriodStatistics: Partial<
    Record<MonthlyPeriodStatisticKey, MonthlyPeriodStatistics>
  > = {};

  static instance?: MonthlyPeriodStatisticsDatabase;

  static createOrGetInstance(): MonthlyPeriodStatisticsDatabase {
    if (!this.instance) {
      this.instance = new MonthlyPeriodStatisticsDatabase();
    }
    return this.instance;
  }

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

        // Add mostPlayedSongs statistics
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

        // Add mostPlayedAlbums statistics
        const artist = song.artist;
        const album = song.album;
        const albumIndex = stats.mostPlayedAlbums.findIndex(
          (albumStat) =>
            albumStat.artist === artist && albumStat.album === album,
        );

        if (albumIndex === -1) {
          stats.mostPlayedAlbums.push({
            artist,
            album,
            value: accumulatedPlays,
          });
        } else {
          stats.mostPlayedAlbums[albumIndex].value += accumulatedPlays;
        }
      }
    }
  }

  finalizeStatistics() {
    util.inspect.defaultOptions = {
      colors: true,
      depth: null,
    };

    // sort mostPlayedSongs by value
    for (const stat of Object.values(this.#monthyPeriodStatistics)) {
      stat.mostPlayedSongs.sort((a, b) => b.value - a.value);
    }

    // sort mostPlayedAlbums by value
    for (const stat of Object.values(this.#monthyPeriodStatistics)) {
      stat.mostPlayedAlbums.sort((a, b) => b.value - a.value);
    }

    console.log(
      'in-memory/MonthlyPeriodStatisticsDatabase: Pre-calculated statistics successfully',
    );
    // console.debug({ '#monthyPeriodStatistics': this.#monthyPeriodStatistics });
  }
}
