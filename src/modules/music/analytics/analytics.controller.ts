import { Controller, Get, Query } from '@nestjs/common';
import {
  AnalyticsService,
  ListMostPlayedSongsByMonthPeriodResponse,
} from './analytics.service';
import { ListMostPlayedSongsByMonthPeriod } from './dtos/list-most-played-by-month-period.dto';

@Controller('/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('/mostPlayedByMonthPeriod/songs')
  listMostPlayedSongsByMonthPeriod(
    @Query() dto: ListMostPlayedSongsByMonthPeriod,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    console.log('AnalyticsController.listMostPlayedSongsByMonthPeriod', {
      dto,
    });
    return this.analyticsService.listMostPlayedSongsByMonthPeriod(
      dto.from,
      dto.to,
    );
  }
}
