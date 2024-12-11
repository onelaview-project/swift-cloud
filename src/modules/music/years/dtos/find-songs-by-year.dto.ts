import { Transform } from 'class-transformer';
import { IsArray, IsIn, IsOptional } from 'class-validator';
import { BaseSearchableRequestDto } from 'src/core/types/dtos/base-searchable-request.dto';

export class FindSongsByYearDto extends BaseSearchableRequestDto {
  @IsIn(['title', 'artist', 'album'])
  @IsOptional()
  sortBy?: 'title' | 'artist' | 'album';

  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsIn(['title', 'artist', 'album'], { each: true })
  @IsOptional()
  searchFields?: ('title' | 'artist' | 'album')[];
}
