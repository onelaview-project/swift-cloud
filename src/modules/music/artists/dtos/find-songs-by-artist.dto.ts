import { Transform } from 'class-transformer';
import { IsArray, IsIn, IsOptional } from 'class-validator';
import { BaseSearchableRequestDto } from 'src/core/types/dtos/base-searchable-request.dto';

export class FindSongsByArtistDto extends BaseSearchableRequestDto {
  @IsIn(['title', 'album', 'year'])
  @IsOptional()
  sortBy?: 'title' | 'album' | 'year';

  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsIn(['title', 'writers', 'album', 'year'], { each: true })
  @IsOptional()
  searchFields?: ('title' | 'writers' | 'album' | 'year')[];
}
