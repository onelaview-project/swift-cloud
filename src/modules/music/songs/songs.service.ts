import { Inject, Injectable } from '@nestjs/common';
import { PaginationRequest } from 'src/core/types/pagination-request.interface';
import { PaginationResponse } from 'src/core/types/pagination-response.interface';
import { Song } from './entities/song.entity';
import { ID } from 'src/core/types/uuid.type';
import {
  FindSongsByArtistAndAlbumFilter,
  FindSongsByArtistFilter,
  FindSongsByWriterFilter,
  FindSongsByYearFilter,
  FindSongsFilter,
  ISongsRepository,
  Pagination,
} from 'src/modules/repository/public-interfaces/songs-repository.interface';

export interface FindSongsRequest
  extends PaginationRequest<ID, 'title' | 'artist' | 'album' | 'year'> {
  searchFields?: ('title' | 'artist' | 'writers' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByArtistRequest
  extends PaginationRequest<ID, 'title' | 'album' | 'year'> {
  artist: string;
  searchFields?: ('title' | 'writers' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByArtistAndAlbumRequest
  extends PaginationRequest<ID, 'title' | 'year'> {
  artist: string;
  album: string;
  searchFields?: ('title' | 'writers' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByWriterRequest
  extends PaginationRequest<ID, 'title' | 'artist' | 'album' | 'year'> {
  writer: string;
  searchFields?: ('title' | 'artist' | 'album' | 'year')[];
  searchTerm?: string;
}

export interface FindSongsByYearRequest
  extends PaginationRequest<ID, 'title' | 'artist' | 'album'> {
  year: number;
  searchFields?: ('title' | 'artist' | 'album')[];
  searchTerm?: string;
}

export interface FindSongsResponse extends PaginationResponse {
  songs: Song[];
}

@Injectable()
export class SongsService {
  constructor(
    @Inject('ISongsRepository')
    private readonly songsRepository: ISongsRepository,
  ) {}

  async getSongById(id: ID): Promise<Song | undefined> {
    return this.songsRepository.getSongById(id);
  }

  async findSongs(request: FindSongsRequest): Promise<FindSongsResponse> {
    if (
      request.sortBy &&
      request.sortBy !== 'title' &&
      request.sortBy !== 'artist' &&
      request.sortBy !== 'album' &&
      request.sortBy !== 'year'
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
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
    };

    const result = await this.songsRepository.findSongs(filter, pagination);

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }

  async findSongsByArtist(
    request: FindSongsByArtistRequest,
  ): Promise<FindSongsResponse> {
    if (
      request.sortBy &&
      request.sortBy !== 'title' &&
      request.sortBy !== 'album' &&
      request.sortBy !== 'year'
    ) {
      throw new Error('Invalid sortBy');
    }

    const filter: FindSongsByArtistFilter = {
      searchFields: request.searchFields,
      searchTerm: request.searchTerm,
    };
    const pagination: Pagination = {
      limit: request.limit || 10,
      lastKey: request.lastKey,
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
    };

    const result = await this.songsRepository.findSongsByArtist(
      request.artist,
      filter,
      pagination,
    );

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }

  async findSongsByArtistAndAlbum(
    request: FindSongsByArtistAndAlbumRequest,
  ): Promise<FindSongsResponse> {
    if (
      request.sortBy &&
      request.sortBy !== 'title' &&
      request.sortBy !== 'year'
    ) {
      throw new Error('Invalid sortBy');
    }

    const filter: FindSongsByArtistAndAlbumFilter = {
      searchFields: request.searchFields,
      searchTerm: request.searchTerm,
    };
    const pagination: Pagination = {
      limit: request.limit || 10,
      lastKey: request.lastKey,
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
    };

    const result = await this.songsRepository.findSongsByArtistAndAlbum(
      request.artist,
      request.album,
      filter,
      pagination,
    );

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }

  async findSongsByWriter(
    request: FindSongsByWriterRequest,
  ): Promise<FindSongsResponse> {
    if (
      request.sortBy &&
      request.sortBy !== 'title' &&
      request.sortBy !== 'artist' &&
      request.sortBy !== 'album' &&
      request.sortBy !== 'year'
    ) {
      throw new Error('Invalid sortBy');
    }

    const filter: FindSongsByWriterFilter = {
      searchFields: request.searchFields,
      searchTerm: request.searchTerm,
    };
    const pagination: Pagination = {
      limit: request.limit || 10,
      lastKey: request.lastKey,
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
    };

    const result = await this.songsRepository.findSongsByWriter(
      request.writer,
      filter,
      pagination,
    );

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }

  async findSongsByYear(
    request: FindSongsByYearRequest,
  ): Promise<FindSongsResponse> {
    if (
      request.sortBy &&
      request.sortBy !== 'title' &&
      request.sortBy !== 'artist' &&
      request.sortBy !== 'album'
    ) {
      throw new Error('Invalid sortBy');
    }

    const filter: FindSongsByYearFilter = {
      searchFields: request.searchFields,
      searchTerm: request.searchTerm,
    };
    const pagination: Pagination = {
      limit: request.limit || 10,
      lastKey: request.lastKey,
      sortBy: request.sortBy,
      sortOrder: request.sortOrder,
    };

    const result = await this.songsRepository.findSongsByYear(
      request.year,
      filter,
      pagination,
    );

    return {
      total: result.total,
      limit: result.limit,
      lastKey: result.lastKey,
      songs: result.songs,
    };
  }
}
