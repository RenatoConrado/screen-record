import { videos } from '@/drizzle/schema';
import { asc, desc, ilike, sql } from 'drizzle-orm';
import type { PgColumn } from 'drizzle-orm/pg-core/columns/common';

export const Filters = [
  'Most Viewed',
  'Least Viewed',
  'Oldest First',
  'Most Recent'
] as const;

export type Filter = typeof Filters[number];

export function getOrderByClause(filter?: Filter | string) {
  switch (filter) {
  case 'Most Viewed':
    return desc(videos.views);
  case 'Least Viewed':
    return asc(videos.views);
  case 'Oldest First':
    return asc(videos.createdAt);
  case 'Most Recent':
  default:
    return desc(videos.createdAt);
  }
}

const fewPages = (tp: number) => Array.from({ length: tp }, (_v, i) => i + 1);
const startPages = (tp: number) => [1, 2, 3, 4, 5, '...', tp];
const endPages = (tp: number) => [1, '...', tp - 4, tp - 3, tp - 2, tp - 1, tp];
const middlePages = (p: number, tp: number) => [1, '...', p - 1, p, p + 1, '...', tp];

export function usePagination(page: number, totalPages: number): Array<number | string> {
  if (totalPages <= 7)
    return fewPages(totalPages);
  else if (page <= 3)
    return startPages(totalPages);
  else if (page >= (totalPages - 2))
    return endPages(totalPages);
  else
    return middlePages(page, totalPages);
}

export function doesTitleMatch<T extends { title: PgColumn; }>(videos: T, searchQuery: string) {
  //language=SQL format=false
  return ilike(
    sql`REPLACE(REPLACE(REPLACE(LOWER(${videos.title}), '-', ''), '.', ''), ' ', '')`,
    `%${searchQuery.replace(/[-. ]/g, '').toLowerCase()}%`
  );
}
