import { Injectable } from '@nestjs/common';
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
import { SortOrder } from 'src/core/types/sort-order.enum';
import { LastKey } from 'src/core/types/last-key.type';
import { ID } from 'src/core/types/uuid.type';
import { SongsDatabase } from './songs.database';
import { Song } from 'src/modules/music/songs/entities/song.entity';

@Injectable()
export class SongsRepository implements ISongsRepository {
  readonly #songsDatabase: SongsDatabase = SongsDatabase.createOrGetInstance();

  #sortSongsInPlace(
    songs: Song[],
    sortOrder: SortOrder = SortOrder.ASC,
    sortBy?: string,
  ): void {
    if (!sortBy && sortOrder === SortOrder.DESC) {
      songs.reverse();
    } else if (sortBy) {
      songs.sort((a, b) => {
        let aValue = a[sortBy];
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
        }

        let bValue = b[sortBy];
        if (typeof bValue === 'string') {
          bValue = bValue.toLowerCase();
        }

        if (sortOrder === SortOrder.ASC) {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }
  }

  #filterSongsInPlace(
    songs: Song[],
    searchFields: string[],
    searchTerm: string,
  ): void {
    if (!searchFields?.length || !searchTerm) {
      return;
    }

    for (let i = songs.length - 1; i >= 0; i--) {
      const song = songs[i];
      const lowerCaseSearchTerm = searchTerm.toLowerCase();

      for (const searchField of searchFields) {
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

        if (searchField === searchFields[searchFields.length - 1]) {
          songs.splice(i, 1);
        }
      }
    }
  }

  #paginateSongs(
    songs: Song[],
    limit: number,
    lastKey?: LastKey | null,
  ): [Song[], LastKey | null] {
    if (lastKey) {
      const lastKeyIndex = songs.findIndex((song) => song.id === lastKey);

      if (lastKeyIndex === -1) {
        throw new Error('Invalid lastKey');
      }

      songs = songs.slice(lastKeyIndex + 1);
    }

    const paginatedResultSongs = songs.slice(0, limit);
    lastKey = null;
    if (
      paginatedResultSongs[paginatedResultSongs.length - 1].id !==
      songs[songs.length - 1].id
    ) {
      lastKey = paginatedResultSongs[paginatedResultSongs.length - 1].id;
    }

    return [paginatedResultSongs, lastKey];
  }

  async #findSongs(
    sortedAndFilteredSongs: Song[],
    pagination: Pagination,
    filter: FindSongsFilter,
  ): Promise<FindSongsResponse> {
    this.#sortSongsInPlace(
      sortedAndFilteredSongs,
      pagination.sortOrder,
      pagination.sortBy,
    );

    this.#filterSongsInPlace(
      sortedAndFilteredSongs,
      filter.searchFields,
      filter.searchTerm,
    );

    if (sortedAndFilteredSongs.length === 0) {
      return {
        total: 0,
        limit: pagination.limit,
        lastKey: null,
        songs: [],
      };
    }

    const total = sortedAndFilteredSongs.length;
    const [paginatedResultSongs, lastKey] = this.#paginateSongs(
      sortedAndFilteredSongs,
      pagination.limit,
      pagination.lastKey,
    );

    return {
      total,
      limit: pagination.limit,
      lastKey,
      songs: paginatedResultSongs,
    };
  }

  async getSongById(id: ID): Promise<Song | undefined> {
    return this.#songsDatabase.songsById[id];
  }

  async findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const sortedAndFilteredSongs = this.#songsDatabase.songs.slice();

    return this.#findSongs(sortedAndFilteredSongs, pagination, filter);
  }

  async findSongsByArtist(
    artist: string,
    filter: FindSongsByArtistFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const sortedAndFilteredSongs = this.#songsDatabase.songs.filter(
      (song) => song.artist === artist,
    );

    return this.#findSongs(sortedAndFilteredSongs, pagination, filter);
  }

  async findSongsByArtistAndAlbum(
    artist: string,
    album: string,
    filter: FindSongsByArtistAndAlbumFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const sortedAndFilteredSongs = this.#songsDatabase.songs.filter(
      (song) => song.artist === artist && song.album === album,
    );

    return this.#findSongs(sortedAndFilteredSongs, pagination, filter);
  }

  async findSongsByWriter(
    writer: string,
    filter: FindSongsByWriterFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const sortedAndFilteredSongs = this.#songsDatabase.songs.filter((song) =>
      song.writers.includes(writer),
    );

    return this.#findSongs(sortedAndFilteredSongs, pagination, filter);
  }

  async findSongsByYear(
    year: number,
    filter: FindSongsByYearFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse> {
    const sortedAndFilteredSongs = this.#songsDatabase.songs.filter(
      (song) => song.year === year,
    );

    return this.#findSongs(sortedAndFilteredSongs, pagination, filter);
  }
}
