import { Controller, Get, Query } from '@nestjs/common';
import {
  FindSongsRequest,
  FindSongsResponse,
  SongsService,
} from './songs.service';
import { FindSongsDto } from './dtos/find-songs.dto';

@Controller('/songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Get()
  async findSongs(@Query() dto: FindSongsDto): Promise<FindSongsResponse> {
    console.log('SongsController.findSongs', { dto });

    const request: FindSongsRequest = {
      searchFields: dto.searchFields,
      searchTerm: dto.searchTerm,
      limit: dto.limit,
      lastKey: dto.lastKey,
      sortBy: dto.sortBy,
      sortOrder: dto.sortOrder,
    };

    return this.songsService.findSongs(request);
  }
}
