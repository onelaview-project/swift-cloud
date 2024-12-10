import { v4 as uuidv4 } from 'uuid';
import * as fs from 'fs';
import * as csv from 'csv-parser';
import { Song } from '../../song.entity';
import { OnModuleInit } from '@nestjs/common';
import { UUID } from 'src/core/types/uuid';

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

export class SongsDatabase implements OnModuleInit {
  #songs: Song[] = [];

  #loadDataFromCsv() {
    fs.createReadStream('SwiftCloud - Sheet1.csv')
      .pipe(csv())
      .on('data', (row: SongCsvRow) => {
        this.#songs.push({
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
        });
      })
      .on('end', () => {
        console.log('SongsDatabase: Load songs from CSV file successfully');
        // console.debug(this.#songs);
      });
  }

  get songs(): Song[] {
    return this.#songs;
  }

  onModuleInit() {
    this.#loadDataFromCsv();
  }
}
