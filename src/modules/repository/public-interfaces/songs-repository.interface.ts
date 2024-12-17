import { PaginationResponse } from 'src/core/types/pagination-response.interface';
import { SortOrder } from 'src/core/types/sort-order.enum';
import { ID } from 'src/core/types/uuid.type';
import { Song } from 'src/modules/music/songs/entities/song.entity';

export interface FindSongsFilter {
  searchFields?: ('title' | 'artist' | 'writers' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByArtistFilter {
  searchFields?: ('title' | 'writers' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByArtistAndAlbumFilter {
  searchFields?: ('title' | 'writers' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByWriterFilter {
  searchFields?: ('title' | 'artist' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByYearFilter {
  searchFields?: ('title' | 'artist' | 'album')[];
  searchTerm?: string;
}

export interface Pagination {
  limit: number;
  lastKey?: ID;
  sortBy?: 'title' | 'artist' | 'album' | 'year';
  sortOrder?: SortOrder;
}

export interface FindSongsResponse extends PaginationResponse {
  songs: Song[];
}

export interface ISongsRepository {
  getSongById(id: ID): Promise<Song | undefined>;

  findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;

  findSongsByArtist(
    artist: string,
    filter: FindSongsByArtistFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;

  findSongsByArtistAndAlbum(
    artist: string,
    album: string,
    filter: FindSongsByArtistAndAlbumFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;

  findSongsByWriter(
    writer: string,
    filter: FindSongsByWriterFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;

  findSongsByYear(
    year: number,
    filter: FindSongsByYearFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;
}
