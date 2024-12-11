import { IsEnum, IsOptional, IsPositive, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { SortOrder } from '../sort-order';
import { LastKey } from '../last-key';

export class BasePaginableRequestDto {
  @Type(() => Number)
  @IsPositive()
  @IsOptional()
  limit: number = 10;

  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder: SortOrder = SortOrder.ASC;

  @IsString()
  @IsOptional()
  sortBy?: string;

  @IsString()
  @IsOptional()
  lastKey?: LastKey;
}
