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
  FindSongsByArtistAndAlbumRequest,
  FindSongsByArtistRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';

@Controller('/artists')
export class ArtistsController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:artist/songs')
  findSongsByArtist(
    @Param('artist') artist: string,
    @Query('limit', new DefaultValuePipe(10)) limit: number,
    @Query(
      'sortOrder',
      new DefaultValuePipe(SortOrder.ASC),
      new ParseEnumPipe(SortOrder),
    )
    sortOrder: SortOrder,
    @Query('sortBy') sortBy?: 'title' | 'album' | 'year',
    @Query('lastKey') lastKey?: LastKey,
    @Query(
      'searchFields',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    searchFields?: ('title' | 'writers' | 'album' | 'year')[],
    @Query('searchTerm') searchTerm?: string,
  ): Promise<FindSongsResponse> {
    console.log('ArtistsController.findSongsByArtist', {
      artist,
      limit,
      lastKey,
      sortBy,
      sortOrder,
      searchFields,
      searchTerm,
    });

    const request: FindSongsByArtistRequest = {
      artist,
      searchFields: searchFields,
      searchTerm: searchTerm,
      limit: limit,
      lastKey: lastKey,
      sortBy: sortBy,
      sortOrder: sortOrder,
    };

    return this.songsService.findSongsByArtist(request);
  }

  @Get('/:artist/albums/:album/songs')
  findSongsByArtistAndAlbum(
    @Param('artist') artist: string,
    @Param('album') album: string,
    @Query('limit', new DefaultValuePipe(10)) limit: number,
    @Query(
      'sortOrder',
      new DefaultValuePipe(SortOrder.ASC),
      new ParseEnumPipe(SortOrder),
    )
    sortOrder: SortOrder,
    @Query('sortBy') sortBy?: 'title' | 'year',
    @Query('lastKey') lastKey?: LastKey,
    @Query(
      'searchFields',
      new ParseArrayPipe({ items: String, separator: ',', optional: true }),
    )
    searchFields?: ('title' | 'writers' | 'year')[],
    @Query('searchTerm') searchTerm?: string,
  ): Promise<FindSongsResponse> {
    console.log('ArtistsController.findSongsByArtistAndAlbum', {
      artist,
      album,
      limit,
      lastKey,
      sortBy,
      sortOrder,
      searchFields,
      searchTerm,
    });

    const request: FindSongsByArtistAndAlbumRequest = {
      artist,
      album,
      searchFields: searchFields,
      searchTerm: searchTerm,
      limit: limit,
      lastKey: lastKey,
      sortBy: sortBy,
      sortOrder: sortOrder,
    };

    return this.songsService.findSongsByArtistAndAlbum(request);
  }
}
