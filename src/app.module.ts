// import 'dotenv/config';

import { MusicModule } from './modules/music/music.module';
import { CommonModule } from './modules/common/common.module';
import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { RepositoryModule } from './modules/repository/repository.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    RepositoryModule.forRoot(),
    CommonModule,
    MusicModule,
  ],
})
export class AppModule {}
