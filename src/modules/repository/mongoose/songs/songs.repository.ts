import * as fs from 'fs';
import * as csv from 'csv-parser';

import { Injectable, OnModuleInit } from '@nestjs/common';
import {
  FindSongsByArtistAndAlbumFilter,
  FindSongsByArtistFilter,
  FindSongsByWriterFilter,
  FindSongsByYearFilter,
  FindSongsFilter,
  FindSongsResponse,
  ISongsRepository,
  Pagination,
} from '../../public-interfaces/songs-repository.interface';
import { ID } from 'src/core/types/uuid.type';
import { Model, Query } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Song as SongModel } from './songs.schema';
import { SongCsvRow } from '../../common/song-csv-row.interface';
import { SortOrder } from 'src/core/types/sort-order.enum';
import { Song } from 'src/modules/music/songs/entities/song.entity';

@Injectable()
export class SongsRepository implements ISongsRepository, OnModuleInit {
  constructor(
    @InjectModel(SongModel.name) private readonly songModel: Model<SongModel>,
  ) {}

  onModuleInit() {
    const songs = [];
    fs.createReadStream('SwiftCloud - Sheet1.csv')
      .pipe(csv())
      .on('data', (row: SongCsvRow) => {
        const song = {
          _id: row.Id,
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

        songs.push(song);
      })
      .on('end', () => {
        this.songModel.bulkWrite(
          songs.map((song) => ({
            updateOne: {
              filter: { _id: song._id },
              update: { $set: song },
              upsert: true,
            },
          })),
        );
        console.log(
          'mongoose/SongsRepository: Loaded songs from CSV file successfully',
        );
      });
  }

  async getSongById(id: ID): Promise<Song | undefined> {
    const song = await this.songModel.findById(id);
    return song.mapToEntity();
  }

  async #findSongs(
    query: Query<SongModel[], SongModel>,
    pagination: Pagination,
    filter: FindSongsFilter,
  ): Promise<FindSongsResponse> {
    if (pagination.sortOrder) {
      query.sort({
        [pagination.sortBy ?? '_id']:
          pagination.sortOrder === SortOrder.ASC ? 1 : -1,
      });
    }

    if (filter.searchFields?.length && filter.searchTerm) {
      const orQueries = filter.searchFields.map((searchField) => {
        if (searchField === 'year') {
          const yearSearchTerm = parseInt(filter.searchTerm);
          if (isNaN(yearSearchTerm)) {
            return { $or: [] };
          } else {
            return { [searchField]: parseInt(filter.searchTerm) };
          }
        } else {
          return {
            [searchField]: {
              $regex: filter.searchTerm,
              $options: 'i',
            },
          };
        }
      });

      query.where({ $or: orQueries });
    }

    const totalQuery = query.clone();
    const total = await totalQuery.countDocuments();

    const cursor = await query.cursor();
    const songs = [];
    let foundFirstItemMatchLastKey = !pagination.lastKey;
    let count = 0;

    for (
      let doc = await cursor.next();
      doc != null;
      doc = await cursor.next()
    ) {
      if (!foundFirstItemMatchLastKey) {
        if (doc._id.toString() === pagination.lastKey) {
          foundFirstItemMatchLastKey = true;
        }

        continue;
      }

      songs.push(doc.mapToEntity());
      count += 1;

      if (count >= pagination.limit) {
        break;
      }
    }

    return {
      songs,
      total,
      limit: pagination.limit,
      lastKey:
        (await cursor.next()) === null ? null : songs[songs.length - 1].id,
    };
  }

  async findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const query = this.songModel.find();

    return this.#findSongs(query, pagination, filter);
  }

  async findSongsByArtist(
    artist: string,
    filter: FindSongsByArtistFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const query = this.songModel.find({ artist });

    return this.#findSongs(query, pagination, filter);
  }

  async findSongsByArtistAndAlbum(
    artist: string,
    album: string,
    filter: FindSongsByArtistAndAlbumFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const query = this.songModel.find({ artist, album });

    return this.#findSongs(query, pagination, filter);
  }

  async findSongsByWriter(
    writer: string,
    filter: FindSongsByWriterFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const query = this.songModel.find({ writers: writer });

    return this.#findSongs(query, pagination, filter);
  }

  async findSongsByYear(
    year: number,
    filter: FindSongsByYearFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const query = this.songModel.find({ year });

    return this.#findSongs(query, pagination, filter);
  }
}
