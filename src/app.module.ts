import { Module } from '@nestjs/common';
import { MusicModule } from './modules/music/music.module';
import { CommonModule } from './modules/common/common.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    CommonModule,
    MusicModule,
    MongooseModule.forRoot('mongodb://admin:password@127.0.0.1:27017'),
  ],
})
export class AppModule {}
