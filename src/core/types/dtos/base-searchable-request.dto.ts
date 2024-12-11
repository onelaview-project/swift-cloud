import { IsArray, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';
import { BasePaginableRequestDto } from './base-paginable-request.dto';

export class BaseSearchableRequestDto extends BasePaginableRequestDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  searchFields?: string[];

  @IsString()
  @IsOptional()
  searchTerm?: string;
}
