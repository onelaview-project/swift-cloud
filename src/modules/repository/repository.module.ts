import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Song, SongSchema } from './mongoose/songs/songs.schema';
import { SongsRepository as InMemSongsRepository } from './in-memory/songs/songs.repository';
import { AnalyticsRepository as InMemAnalyticsRepository } from './in-memory/analytics/analytics.repository';
import { SongsRepository as MongooseSongsRepository } from './mongoose/songs/songs.repository';
import { AnalyticsRepository as MongooseAnalyticsRepository } from './mongoose/analytics/analytics.repository';

@Module({})
export class RepositoryModule {
  static forRoot() {
    const shouldUseInMemDB = process.env.USE_IN_MEMORY_DB === 'true';

    if (shouldUseInMemDB) {
      return {
        module: RepositoryModule,
        providers: [],
        exports: [],
      };
    }

    return {
      module: RepositoryModule,
      imports: [
        MongooseModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            uri: configService.get<string>('MONGO_DB_URI'),
            user: configService.get<string>('MONGO_DB_USERNAME'),
            pass: configService.get<string>('MONGO_DB_PASSWORD'),
          }),
        }),
      ],
    };
  }

  static async forFeatureAsync() {
    await ConfigModule.envVariablesLoaded;

    const shouldUseInMemDB = process.env.USE_IN_MEMORY_DB === 'true';

    if (shouldUseInMemDB) {
      return {
        module: RepositoryModule,
        providers: [
          {
            provide: 'ISongsRepository',
            useClass: InMemSongsRepository,
          },
          {
            provide: 'IAnalyticsRepository',
            useClass: InMemAnalyticsRepository,
          },
        ],
        exports: ['ISongsRepository', 'IAnalyticsRepository'],
      };
    }

    return {
      module: RepositoryModule,
      imports: [
        MongooseModule.forFeature([{ name: Song.name, schema: SongSchema }]),
      ],
      providers: [
        {
          provide: 'ISongsRepository',
          useClass: MongooseSongsRepository,
        },
        {
          provide: 'IAnalyticsRepository',
          useClass: MongooseAnalyticsRepository,
        },
      ],
      exports: ['ISongsRepository', 'IAnalyticsRepository'],
    };
  }
}
