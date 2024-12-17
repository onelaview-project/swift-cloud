import { Controller, Get, Query } from '@nestjs/common';
import {
  AnalyticsService,
  ListMostPlayedAlbumsByMonthPeriodResponse,
  ListMostPlayedSongsByMonthPeriodResponse,
} from './analytics.service';
import { ListMostPlayedSongsByMonthPeriod } from './dtos/list-most-played-songs-by-month-period.dto';
import { ListMostPlayedAlbumsByMonthPeriod } from './dtos/list-most-played-albums-by-month-period.dto';

@Controller('/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('/mostPlayedByMonthPeriod/songs')
  async listMostPlayedSongsByMonthPeriod(
    @Query() dto: ListMostPlayedSongsByMonthPeriod,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    console.log('AnalyticsController.listMostPlayedSongsByMonthPeriod', {
      dto,
    });
    return this.analyticsService.listMostPlayedSongsByMonthPeriod(
      dto.from,
      dto.to,
      dto.limit,
    );
  }

  @Get('/mostPlayedByMonthPeriod/albums')
  async listMostPlayedAlbumsByMonthPeriod(
    @Query() dto: ListMostPlayedAlbumsByMonthPeriod,
  ): Promise<ListMostPlayedAlbumsByMonthPeriodResponse> {
    console.log('AnalyticsController.listMostPlayedAlbumsByMonthPeriod', {
      dto,
    });
    return this.analyticsService.listMostPlayedAlbumsByMonthPeriod(
      dto.from,
      dto.to,
      dto.limit,
    );
  }
}
