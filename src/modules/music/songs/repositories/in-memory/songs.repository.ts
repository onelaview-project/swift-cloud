import { Injectable } from '@nestjs/common';
import { SongsDatabase } from './songs.database';
import {
  FindSongsFilter,
  FindSongsResponse,
  ISongsRepository,
  Pagination,
} from '../interfaces/songs-repository.interface';

@Injectable()
export class SongsRepository implements ISongsRepository {
  constructor(private readonly songsDatabase: SongsDatabase) {}

  async findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    let sortedSongs = this.songsDatabase.songs;

    if (pagination.sort) {
      sortedSongs = sortedSongs.slice().sort((a, b) => {
        let aValue = a[pagination.sort.by];
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
        }

        let bValue = b[pagination.sort.by];
        if (typeof bValue === 'string') {
          bValue = bValue.toLowerCase();
        }

        if (pagination.sort.order === 'ASC') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

    return {
      lastKey: 'lastKey',
      total: 100,
      songs: sortedSongs,
    };
  }
}
