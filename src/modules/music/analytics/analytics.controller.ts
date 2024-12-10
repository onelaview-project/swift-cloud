import { Controller, Get, Query } from '@nestjs/common';
import {
  AnalyticsService,
  ListMostPlayedSongsByMonthPeriodResponse,
} from './analytics.service';

@Controller('/analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('/mostPlayedByMonthPeriod/songs')
  listMostPlayedSongsByMonthPeriod(
    @Query('from') from: string,
    @Query('to') to: string,
  ): Promise<ListMostPlayedSongsByMonthPeriodResponse> {
    console.log('AnalyticsController.listMostPlayedSongsByMonthPeriod', {
      from,
      to,
    });
    return this.analyticsService.listMostPlayedSongsByMonthPeriod(
      new Date('2024-06-01'),
      new Date('2024-08-01'),
    );
  }
}
