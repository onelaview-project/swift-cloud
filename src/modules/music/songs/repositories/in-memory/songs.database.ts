import * as fs from 'fs';
import * as csv from 'csv-parser';
import { Song } from '../../entities/song.entity';
import { ID } from 'src/core/types/uuid';
import { SongCsvRow } from '../common/song-csv-row.interface';
import { MonthlyPeriodStatisticsDatabase } from 'src/modules/music/analytics/repositories/in-memory/monthly-period-statistics.database';

export class SongsDatabase {
  #songs: Song[] = [];
  #songsById: Record<ID, Song> = {};

  static instance?: SongsDatabase;

  static createOrGetInstance(): SongsDatabase {
    if (!this.instance) {
      this.instance = new SongsDatabase();
    }
    return this.instance;
  }

  constructor() {
    this.#loadDataFromCsv();
  }

  #loadDataFromCsv() {
    fs.createReadStream('SwiftCloud - Sheet1.csv')
      .pipe(csv())
      .on('data', (row: SongCsvRow) => {
        const song: Song = {
          id: row.Id,
          title: row.Song,
          artist: row.Artist.replace(/\n/g, ' '),
          writers: row.Writer.split('\n'),
          album: row.Album,
          year: parseInt(row.Year),
          monthlyPlayCounts: new Map([
            ['2024-06', parseInt(row['Plays - June'])],
            ['2024-07', parseInt(row['Plays - July'])],
            ['2024-08', parseInt(row['Plays - August'])],
          ]),
        };
        this.#songs.push(song);
        this.#songsById[song.id] = song;
        MonthlyPeriodStatisticsDatabase.createOrGetInstance().ingestSongAndCalculateStatistics(
          song,
        );
      })
      .on('end', () => {
        console.log(
          'in-memory/SongsDatabase: Loaded songs from CSV file successfully',
        );
        // console.debug(this.#songs);

        MonthlyPeriodStatisticsDatabase.createOrGetInstance().finalizeStatistics();
      });
  }

  get songs(): Song[] {
    return this.#songs;
  }

  get songsById(): Record<ID, Song> {
    return this.#songsById;
  }
}
