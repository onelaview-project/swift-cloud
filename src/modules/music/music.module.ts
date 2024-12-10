import { Module } from '@nestjs/common';
import { SongsController } from './songs/songs.controller';
import { SongsService } from './songs/songs.service';
import { SongsRepository } from './songs/repositories/in-memory/songs.repository';
import { SongsDatabase } from './songs/repositories/in-memory/songs.database';
import { ArtistsController } from './artists/artists.controller';
import { WritersController } from './writers/writers.controller';
import { YearsController } from './years/years.controller';
import { MonthlyPeriodStatisticsDatabase } from './analytics/repositories/in-memory/monthly-period-statistics.database';
import { AnalyticsRepository } from './analytics/repositories/in-memory/analytics.repository';
import { AnalyticsService } from './analytics/analytics.service';
import { AnalyticsController } from './analytics/analytics.controller';

@Module({
  imports: [],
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
    SongsRepository,
    AnalyticsRepository,
    SongsDatabase,
    MonthlyPeriodStatisticsDatabase,
  ],
})
export class MusicModule {}
