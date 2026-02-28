import { videos } from '@/drizzle/schema';
import { asc, desc } from 'drizzle-orm';

export type Filter = 'Most Viewed' | 'Least Viewed' | 'Oldest First' | 'Most Recent';

export function getOrderByClause(filter?: Filter) {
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
const startPages = (tp: number) => [ 1, 2, 3, 4, 5, '...', tp ];
const endPages = (tp: number) => [ 1, '...', tp - 4, tp - 3, tp - 2, tp - 1, tp ];
const middlePages = (p: number, tp: number) => [ 1, '...', p - 1, p, p + 1, '...', tp ];

export function pagination(page: number, totalPages: number): Array<number | string> {
  if (totalPages <= 7)
    return fewPages(totalPages);
  else if (page <= 3)
    return startPages(totalPages);
  else if (page >= (totalPages - 2))
    return endPages(totalPages);
  else
    return middlePages(page, totalPages);
}
