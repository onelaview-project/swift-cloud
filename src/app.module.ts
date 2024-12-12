import { Module } from '@nestjs/common';
import { MusicModule } from './modules/music/music.module';
import { CommonModule } from './modules/common/common.module';

@Module({
  imports: [CommonModule, MusicModule],
})
export class AppModule {}
