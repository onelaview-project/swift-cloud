import {
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseArrayPipe,
  ParseEnumPipe,
  Query,
} from '@nestjs/common';
import { SortOrder } from 'src/core/types/sort-order';
import { LastKey } from 'src/core/types/last-key';
import {
  FindSongsByWriterRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';

@Controller('/writers')
export class WritersController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:writer/songs')
  findSongsByWriter(
    @Param('writer') writer: string,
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
    searchFields?: ('title' | 'artist' | 'album' | 'year')[],
    @Query('searchTerm') searchTerm?: string,
  ): Promise<FindSongsResponse> {
    console.log('WritersController.findSongsByWriter', {
      writer,
      limit,
      lastKey,
      sortBy,
      sortOrder,
      searchFields,
      searchTerm,
    });

    const request: FindSongsByWriterRequest = {
      writer,
      searchFields: searchFields,
      searchTerm: searchTerm,
      limit: limit,
      lastKey: lastKey,
      sortBy: sortBy,
      sortOrder: sortOrder,
    };

    return this.songsService.findSongsByWriter(request);
  }
}
