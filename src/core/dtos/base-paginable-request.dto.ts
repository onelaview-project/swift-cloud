import { IsEnum, IsOptional, IsPositive, IsString, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { SortOrder } from '../types/sort-order.enum';
import { LastKey } from '../types/last-key.type';

export class BasePaginableRequestDto {
  @Type(() => Number)
  @IsPositive()
  @Max(100)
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
