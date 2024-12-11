import { Transform } from 'class-transformer';
import { IsArray, IsIn, IsOptional } from 'class-validator';
import { BaseSearchableRequestDto } from 'src/core/types/dtos/base-searchable-request.dto';

export class FindSongsDto extends BaseSearchableRequestDto {
  @IsIn(['title', 'artist', 'album', 'year'])
  @IsOptional()
  sortBy?: 'title' | 'artist' | 'album' | 'year';

  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsIn(['title', 'artist', 'writers', 'album', 'year'], { each: true })
  @IsOptional()
  searchFields?: ('title' | 'artist' | 'writers' | 'album' | 'year')[];
}
