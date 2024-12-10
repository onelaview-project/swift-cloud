import { SortOrder } from './sort-order';

export interface PaginationRequest<
  LastKey extends string,
  SortBy extends string,
> {
  limit?: number;
  lastKey?: LastKey;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
}
