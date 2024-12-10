import { Injectable } from '@nestjs/common';
import { SongsDatabase } from './songs.database';
import {
  FindSongsFilter,
  FindSongsResponse,
  ISongsRepository,
  Pagination,
} from '../interfaces/songs-repository.interface';
import { Song } from '../../song.entity';
import { SortOrder } from 'src/core/types/sort-order';

@Injectable()
export class SongsRepository implements ISongsRepository {
  constructor(private readonly songsDatabase: SongsDatabase) {}

  async findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    let sortedAndFilteredSongs: Song[];

    const sortOrder = pagination.sortOrder ?? SortOrder.ASC;
    if (pagination.sortBy) {
      sortedAndFilteredSongs = this.songsDatabase.songs.slice().sort((a, b) => {
        let aValue = a[pagination.sortBy];
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
        }

        let bValue = b[pagination.sortBy];
        if (typeof bValue === 'string') {
          bValue = bValue.toLowerCase();
        }

        if (sortOrder === SortOrder.ASC) {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    } else {
      sortedAndFilteredSongs = this.songsDatabase.songs.slice();
      if (sortOrder === SortOrder.DESC) {
        sortedAndFilteredSongs.reverse();
      }
    }

    if (filter.searchFields?.length > 0 && filter.searchTerm) {
      for (let i = sortedAndFilteredSongs.length - 1; i >= 0; i--) {
        const song = sortedAndFilteredSongs[i];
        const lowerCaseSearchTerm = filter.searchTerm.toLowerCase();

        for (const searchField of filter.searchFields) {
          if (Array.isArray(song[searchField])) {
            if (
              song[searchField].find((value: string) =>
                value.toLowerCase().includes(lowerCaseSearchTerm),
              )
            ) {
              break;
            }
          } else {
            if (
              String(song[searchField])
                .toLowerCase()
                .includes(lowerCaseSearchTerm)
            ) {
              break;
            }
          }

          if (
            searchField === filter.searchFields[filter.searchFields.length - 1]
          ) {
            sortedAndFilteredSongs.splice(i, 1);
          }
        }
      }
    }

    if (sortedAndFilteredSongs.length === 0) {
      return {
        total: 0,
        limit: pagination.limit,
        lastKey: null,
        songs: [],
      };
    }

    if (pagination.lastKey) {
      const lastKeyIndex = sortedAndFilteredSongs.findIndex(
        (song) => song.id === pagination.lastKey,
      );

      if (lastKeyIndex === -1) {
        throw new Error('Invalid lastKey');
      }

      sortedAndFilteredSongs = sortedAndFilteredSongs.slice(lastKeyIndex + 1);
    }

    const paginatedResultSongs = sortedAndFilteredSongs.slice(
      0,
      pagination.limit,
    );
    let lastKey: string | null = null;
    if (
      paginatedResultSongs[paginatedResultSongs.length - 1].id !==
      sortedAndFilteredSongs[sortedAndFilteredSongs.length - 1].id
    ) {
      lastKey = paginatedResultSongs[paginatedResultSongs.length - 1].id;
    }

    return {
      total: sortedAndFilteredSongs.length,
      limit: pagination.limit,
      lastKey: lastKey,
      songs: paginatedResultSongs,
    };
  }
}
