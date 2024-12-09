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
        if (pagination.sort.order === 'ASC') {
          return a[pagination.sort.by] > b[pagination.sort.by] ? 1 : -1;
        } else {
          return a[pagination.sort.by] < b[pagination.sort.by] ? 1 : -1;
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
