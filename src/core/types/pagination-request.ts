import { SortOrder } from './sort-order';

export interface PaginationRequest<T extends string, U extends string> {
  limit?: number;
  lastKey?: T;
  sort?: {
    by: U;
    order: SortOrder;
  };
}
