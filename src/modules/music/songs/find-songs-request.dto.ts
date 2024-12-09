import { SortOrder } from 'src/core/types/sort-order';

export class FindSongsRequestDto {
  readonly limit: number;
  readonly lastKey: string;
  readonly sortBy: 'title' | 'artist' | 'album' | 'year';
  readonly sortOrder: SortOrder;
  readonly title?: string;
  readonly artist?: string;
  readonly writer?: string;
  readonly album?: string;
  readonly year?: number;
}
