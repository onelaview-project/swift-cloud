import { Injectable } from '@nestjs/common';
import { PaginationRequest } from 'src/core/types/pagination-request';
import { PaginationResponse } from 'src/core/types/pagination-response';
import { Song } from './song.entity';
import { SongsRepository } from './repositories/in-memory/songs.repository';
import {
  FindSongsFilter,
  Pagination,
} from './repositories/interfaces/songs-repository.interface';
import { UUID } from 'src/core/types/uuid';

export interface FindSongsRequest
  extends PaginationRequest<UUID, 'title' | 'artist' | 'album' | 'year'> {
  searchFields?: ('title' | 'artist' | 'writer' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsResponse extends PaginationResponse {
  songs: Song[];
}

@Injectable()
export class SongsService {
  constructor(private readonly songsRepository: SongsRepository) {}

  async findSongs(request: FindSongsRequest): Promise<FindSongsResponse> {
    if (
      request.sort &&
      request.sort.by !== 'title' &&
      request.sort.by !== 'artist' &&
      request.sort.by !== 'album' &&
      request.sort.by !== 'year'
    ) {
      throw new Error('Invalid sortBy');
    }

    const filter: FindSongsFilter = {
      searchFields: request.searchFields,
      searchTerm: request.searchTerm,
    };
    const pagination: Pagination = {
      limit: request.limit || 10,
      lastKey: request.lastKey,
    };

    if (request.sort) {
      pagination.sort = {
        by: request.sort.by,
        order: request.sort.order,
      };
    }

    const result = await this.songsRepository.findSongs(filter, pagination);

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }
}
