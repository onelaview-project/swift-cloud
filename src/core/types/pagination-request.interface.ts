import { LastKey } from './last-key.type';
import { SortOrder } from './sort-order.enum';

export interface PaginationRequest<
  LastKeyType extends LastKey,
  SortByType extends string,
> {
  limit?: number;
  lastKey?: LastKeyType;
  sortBy?: SortByType;
  sortOrder?: SortOrder;
}
