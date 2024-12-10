import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseArrayPipe,
  ParseEnumPipe,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { SortOrder } from 'src/core/types/sort-order';
import { LastKey } from 'src/core/types/last-key';
import {
  FindSongsByYearRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';

@Controller('/years')
export class YearsController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:year/songs')
  findSongsByYear(
    @Param('year', new ParseIntPipe()) year: number,
    @Query('limit', new DefaultValuePipe(10)) limit: number,
    @Query(
      'sortOrder',
      new DefaultValuePipe(SortOrder.ASC),
      new ParseEnumPipe(SortOrder),
    )
    sortOrder: SortOrder,
    @Query('sortBy') sortBy?: 'title' | 'artist' | 'album',
    @Query('lastKey') lastKey?: LastKey,
    @Query(
      'searchFields',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    searchFields?: ('title' | 'artist' | 'album')[],
    @Query('searchTerm') searchTerm?: string,
  ): Promise<FindSongsResponse> {
    console.log('YearsController.findSongsByYear', {
      year,
      limit,
      lastKey,
      sortBy,
      sortOrder,
      searchFields,
      searchTerm,
    });

    const request: FindSongsByYearRequest = {
      year,
      searchFields: searchFields,
      searchTerm: searchTerm,
      limit: limit,
      lastKey: lastKey,
      sortBy: sortBy,
      sortOrder: sortOrder,
    };

    return this.songsService.findSongsByYear(request);
  }
}
