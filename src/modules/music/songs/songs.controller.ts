import {
  Controller,
  DefaultValuePipe,
  Get,
  ParseArrayPipe,
  ParseEnumPipe,
  Query,
} from '@nestjs/common';
import {
  FindSongsRequest,
  FindSongsResponse,
  SongsService,
} from './songs.service';
import { SortOrder } from 'src/core/types/sort-order';
import { LastKey } from 'src/core/types/last-key';

@Controller('/songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Get()
  findSongs(
    @Query('limit', new DefaultValuePipe(10)) limit: number,
    @Query(
      'sortOrder',
      new DefaultValuePipe(SortOrder.ASC),
      new ParseEnumPipe(SortOrder),
    )
    sortOrder: SortOrder,
    @Query('sortBy') sortBy?: 'title' | 'artist' | 'album' | 'year',
    @Query('lastKey') lastKey?: LastKey,
    @Query(
      'searchFields',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    searchFields?: ('title' | 'artist' | 'writers' | 'album' | 'year')[],
    @Query('searchTerm') searchTerm?: string,
  ): Promise<FindSongsResponse> {
    console.log('SongsController.findSongs', {
      limit,
      lastKey,
      sortBy,
      sortOrder,
      searchFields,
      searchTerm,
    });

    const request: FindSongsRequest = {
      searchFields: searchFields,
      searchTerm: searchTerm,
      limit: limit,
      lastKey: lastKey,
      sortBy: sortBy,
      sortOrder: sortOrder,
    };

    return this.songsService.findSongs(request);
  }
}
