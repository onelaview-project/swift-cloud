import { Module } from '@nestjs/common';
import { SongsController } from './songs/songs.controller';
import { SongsService } from './songs/songs.service';
import { ArtistsController } from './artists/artists.controller';
import { WritersController } from './writers/writers.controller';
import { YearsController } from './years/years.controller';
import { AnalyticsService } from './analytics/analytics.service';
import { AnalyticsController } from './analytics/analytics.controller';
import { RepositoryModule } from '../repository/repository.module';

@Module({
  imports: [RepositoryModule.forFeatureAsync()],
  controllers: [
    SongsController,
    ArtistsController,
    WritersController,
    YearsController,
    AnalyticsController,
  ],
  providers: [SongsService, AnalyticsService],
})
export class MusicModule {}
