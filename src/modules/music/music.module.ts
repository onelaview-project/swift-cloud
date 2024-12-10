import { Module } from '@nestjs/common';
import { SongsController } from './songs/songs.controller';
import { SongsService } from './songs/songs.service';
import { SongsRepository } from './songs/repositories/in-memory/songs.repository';
import { SongsDatabase } from './songs/repositories/in-memory/songs.database';
import { ArtistsController } from './artists/artists.controller';

@Module({
  imports: [],
  controllers: [SongsController, ArtistsController],
  providers: [SongsService, SongsRepository, SongsDatabase],
})
export class MusicModule {}
