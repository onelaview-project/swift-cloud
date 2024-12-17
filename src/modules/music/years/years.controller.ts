import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import {
  FindSongsByYearRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';
import { FindSongsByYearDto } from './dtos/find-songs-by-year.dto';

@Controller('/years')
export class YearsController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:year/songs')
  async findSongsByYear(
    @Param('year', new ParseIntPipe()) year: number,
    @Query() dto: FindSongsByYearDto,
  ): Promise<FindSongsResponse> {
    console.log('YearsController.findSongsByYear', { year, dto });

    const request: FindSongsByYearRequest = {
      year,
      searchFields: dto.searchFields,
      searchTerm: dto.searchTerm,
      limit: dto.limit,
      lastKey: dto.lastKey,
      sortBy: dto.sortBy,
      sortOrder: dto.sortOrder,
    };

    return this.songsService.findSongsByYear(request);
  }
}
