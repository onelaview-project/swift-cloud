import { Controller, Get, Query } from '@nestjs/common';
import { SongsService } from './songs.service';
import { FindSongsRequestDto } from './find-songs-request.dto';

@Controller('/songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Get()
  findSongs(@Query() findSongsRequestDto: FindSongsRequestDto): any {
    console.log('SongsController.findSongs', { findSongsRequestDto });
    return this.songsService.findSongs({
      title: findSongsRequestDto.title,
      artist: findSongsRequestDto.artist,
      writer: findSongsRequestDto.writer,
      album: findSongsRequestDto.album,
      year: findSongsRequestDto.year,
      limit: findSongsRequestDto.limit,
      lastKey: findSongsRequestDto.lastKey,
      sort: {
        by: findSongsRequestDto.sortBy,
        order: findSongsRequestDto.sortOrder,
      },
    });
  }
}
