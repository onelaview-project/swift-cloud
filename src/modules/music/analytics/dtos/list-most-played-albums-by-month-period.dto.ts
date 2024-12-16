import { Type } from 'class-transformer';
import { IsDate, IsOptional, IsPositive, Max } from 'class-validator';
import { IsEarlierThanOrEqual } from 'src/core/types/validators/is-earlier-than-or-equal.validator';

export class ListMostPlayedAlbumsByMonthPeriod {
  @Type(() => Date)
  @IsDate()
  @IsEarlierThanOrEqual('to', {
    message: 'from must be earlier than or equal to to',
  })
  from: Date;

  @Type(() => Date)
  @IsDate()
  to: Date;

  @Type(() => Number)
  @IsPositive()
  @Max(100)
  @IsOptional()
  limit: number = 10;
}
