import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  FindSongsByWriterRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';
import { FindSongsByWriterDto } from './dtos/find-songs-by-writer.dto';

@Controller('/writers')
export class WritersController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:writer/songs')
  async findSongsByWriter(
    @Param('writer') writer: string,
    @Query() dto: FindSongsByWriterDto,
  ): Promise<FindSongsResponse> {
    console.log('WritersController.findSongsByWriter', { writer, dto });

    const request: FindSongsByWriterRequest = {
      writer,
      searchFields: dto.searchFields,
      searchTerm: dto.searchTerm,
      limit: dto.limit,
      lastKey: dto.lastKey,
      sortBy: dto.sortBy,
      sortOrder: dto.sortOrder,
    };

    return this.songsService.findSongsByWriter(request);
  }
}
