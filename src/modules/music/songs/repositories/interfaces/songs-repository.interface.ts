import { PaginationResponse } from 'src/core/types/pagination-response';
import { SortOrder } from 'src/core/types/sort-order';
import { Song } from '../../song.entity';
import { UUID } from 'src/core/types/uuid';

export interface FindSongsFilter {
  searchFields?: ('title' | 'artist' | 'writer' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface Pagination {
  limit: number;
  lastKey?: UUID;
  sort?: {
    by: 'title' | 'artist' | 'album' | 'year';
    order: SortOrder;
  };
}

export interface FindSongsResponse extends PaginationResponse {
  songs: Song[];
}

export interface ISongsRepository {
  findSongs(
    filter: FindSongsFilter,
    pagination: Pagination,
  ): Promise<FindSongsResponse>;
}
