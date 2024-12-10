import * as fs from 'fs';
import * as csv from 'csv-parser';
import { Song } from '../../entities/song.entity';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { UUID } from 'src/core/types/uuid';
import { MonthlyPeriodStatisticsDatabase } from '../../../analytics/repositories/in-memory/monthly-period-statistics.database';

interface SongCsvRow {
  Id: UUID;
  Song: string;
  Artist: string;
  Writer: string;
  Album: string;
  Year: string;
  'Plays - June': string;
  'Plays - July': string;
  'Plays - August': string;
}

@Injectable()
export class SongsDatabase implements OnModuleInit {
  #songs: Song[] = [];
  #songsById: Record<UUID, Song> = {};

  constructor(
    private readonly monthlyPeriodSongsStatisticsDatabase: MonthlyPeriodStatisticsDatabase,
  ) {}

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
          monthlyPlayCounts: {
            '2024-06': parseInt(row['Plays - June']),
            '2024-07': parseInt(row['Plays - July']),
            '2024-08': parseInt(row['Plays - August']),
          },
        };
        this.#songs.push(song);
        this.#songsById[song.id] = song;
        this.monthlyPeriodSongsStatisticsDatabase.ingestSongAndCalculateStatistics(
          song,
        );
      })
      .on('end', () => {
        console.log('SongsDatabase: Loaded songs from CSV file successfully');
        // console.debug(this.#songs);

        this.monthlyPeriodSongsStatisticsDatabase.finalizeStatistics();
      });
  }

  get songs(): Song[] {
    return this.#songs;
  }

  get songsById(): Record<UUID, Song> {
    return this.#songsById;
  }

  onModuleInit() {
    this.#loadDataFromCsv();
  }
}
