import { Module } from '@nestjs/common';
import { SongsController } from './songs/songs.controller';
import { SongsService } from './songs/songs.service';
import { SongsRepository as InMemSongsRepository } from './songs/repositories/in-memory/songs.repository';
import { SongsDatabase } from './songs/repositories/in-memory/songs.database';
import { ArtistsController } from './artists/artists.controller';
import { WritersController } from './writers/writers.controller';
import { YearsController } from './years/years.controller';
import { MonthlyPeriodStatisticsDatabase } from './analytics/repositories/in-memory/monthly-period-statistics.database';
import { AnalyticsRepository as InMemAnalyticsRepository } from './analytics/repositories/in-memory/analytics.repository';
import { AnalyticsService } from './analytics/analytics.service';
import { AnalyticsController } from './analytics/analytics.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Song, SongSchema } from './songs/repositories/mongoose/songs.schema';
import { SongsRepository as MongooseSongsRepository } from './songs/repositories/mongoose/songs.repository';
import { AnalyticsRepository as MongooseAnalyticsRepository } from './analytics/repositories/mongoose/analytics.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Song.name, schema: SongSchema }]),
  ],
  controllers: [
    SongsController,
    ArtistsController,
    WritersController,
    YearsController,
    AnalyticsController,
  ],
  providers: [
    SongsService,
    AnalyticsService,
    {
      provide: 'ISongsRepository',
      // useClass: InMemSongsRepository,
      useClass: MongooseSongsRepository,
    },
    {
      provide: 'IAnalyticsRepository',
      // useClass: InMemAnalyticsRepository,
      useClass: MongooseAnalyticsRepository,
    },
    SongsDatabase,
    MonthlyPeriodStatisticsDatabase,
  ],
})
export class MusicModule {}
