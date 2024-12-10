import { LastKey } from './last-key';
import { SortOrder } from './sort-order';

export interface PaginationRequest<
  LastKeyType extends LastKey,
  SortByType extends string,
> {
  limit?: number;
  lastKey?: LastKeyType;
  sortBy?: SortByType;
  sortOrder?: SortOrder;
}
