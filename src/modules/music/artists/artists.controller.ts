import { Controller, Get, Param, Query } from '@nestjs/common';
import {
  FindSongsByArtistAndAlbumRequest,
  FindSongsByArtistRequest,
  FindSongsResponse,
  SongsService,
} from '../songs/songs.service';
import { FindSongsByArtistDto } from './dtos/find-songs-by-artist.dto';
import { FindSongsByArtistAndAlbumDto } from './dtos/find-songs-by-artist-and-album.dto';

@Controller('/artists')
export class ArtistsController {
  constructor(private readonly songsService: SongsService) {}

  @Get('/:artist/songs')
  async findSongsByArtist(
    @Param('artist') artist: string,
    @Query() dto: FindSongsByArtistDto,
  ): Promise<FindSongsResponse> {
    console.log('ArtistsController.findSongsByArtist', { artist, dto });

    const request: FindSongsByArtistRequest = {
      artist,
      searchFields: dto.searchFields,
      searchTerm: dto.searchTerm,
      limit: dto.limit,
      lastKey: dto.lastKey,
      sortBy: dto.sortBy,
      sortOrder: dto.sortOrder,
    };

    return this.songsService.findSongsByArtist(request);
  }

  @Get('/:artist/albums/:album/songs')
  async findSongsByArtistAndAlbum(
    @Param('artist') artist: string,
    @Param('album') album: string,
    @Query() dto: FindSongsByArtistAndAlbumDto,
  ): Promise<FindSongsResponse> {
    console.log('ArtistsController.findSongsByArtistAndAlbum', {
      artist,
      album,
      dto,
    });

    const request: FindSongsByArtistAndAlbumRequest = {
      artist,
      album,
      searchFields: dto.searchFields,
      searchTerm: dto.searchTerm,
      limit: dto.limit,
      lastKey: dto.lastKey,
      sortBy: dto.sortBy,
      sortOrder: dto.sortOrder,
    };

    return this.songsService.findSongsByArtistAndAlbum(request);
  }
}
