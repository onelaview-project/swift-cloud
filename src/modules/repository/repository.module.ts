import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { SongsRepository as InMemSongsRepository } from '../music/songs/repositories/in-memory/songs.repository';
import { AnalyticsRepository as InMemAnalyticsRepository } from '../music/analytics/repositories/in-memory/analytics.repository';
import { SongsRepository as MongooseSongsRepository } from '../music/songs/repositories/mongoose/songs.repository';
import { AnalyticsRepository as MongooseAnalyticsRepository } from '../music/analytics/repositories/mongoose/analytics.repository';
import {
  Song,
  SongSchema,
} from '../music/songs/repositories/mongoose/songs.schema';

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
