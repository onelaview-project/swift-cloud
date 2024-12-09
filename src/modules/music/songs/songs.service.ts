import { v4 as uuidv4 } from 'uuid';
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

interface FindSongsRequest
  extends PaginationRequest<UUID, 'title' | 'artist' | 'album' | 'year'> {
  title?: string;
  artist?: string;
  writer?: string;
  album?: string;
  year?: number;
}

interface FindSongsResponse extends PaginationResponse {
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
      title: request.title,
      artist: request.artist,
      writer: request.writer,
      album: request.album,
      year: request.year,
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
      lastKey: result.lastKey,
      total: result.total,
      songs: result.songs,
    };
  }
}
