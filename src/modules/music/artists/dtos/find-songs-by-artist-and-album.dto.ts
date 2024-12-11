import { Transform } from 'class-transformer';
import { IsArray, IsIn, IsOptional } from 'class-validator';
import { BaseSearchableRequestDto } from 'src/core/types/dtos/base-searchable-request.dto';

export class FindSongsByArtistAndAlbumDto extends BaseSearchableRequestDto {
  @IsIn(['title', 'year'])
  @IsOptional()
  sortBy?: 'title' | 'year';

  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  @IsArray()
  @IsIn(['title', 'writers', 'year'], { each: true })
  @IsOptional()
  searchFields?: ('title' | 'writers' | 'year')[];
}
