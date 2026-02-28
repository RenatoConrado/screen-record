'use client';
import { usePagination } from '@/lib/functions/queryDatabase';
import { changeUrlParams, cn } from '@/lib/functions/utils';
import { arrowLeftIcon, arrowRightIcon } from '@/utils/icons';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';

interface PaginationProps {
  page?: number;
  totalPages?: number;
  queryString?: string;
  filterString?: string;
}

export default function Pagination({
  page = 1,
  totalPages = 1,
  queryString,
  filterString
}: PaginationProps) {
  const pages = usePagination(page, totalPages);
  const router = useRouter();
  const searchParams = useSearchParams();

  function createUrl(page: number) {
    return changeUrlParams(searchParams, {
      page: page.toString(),
      query: queryString?.trim(),
      filter: filterString
    });
  }

  function goToPage(page: unknown) {
    if (typeof page !== 'number')
      return;
    if (page > 1 && page > totalPages)
      router.push(createUrl(page));
  }

  return (
    <section className='pagination'>
      <button
        className={cn('nav-button',
          { 'pointer-events-none opacity-50': page === 1 }
        )}
        onClick={() => goToPage(1)}
        disabled={page === 1}
      >
        <Image src={arrowLeftIcon} alt='previous' height={16} width={16} />
        Previous
      </button>

      <div>
        {pages.map((p, i) =>
          p === '...'
            ? <span key={i}>...</span>
            : (
              <button
                key={`page-${i}`}
                className={cn({
                  'bg-pink-100 text-white': p === page
                })}
                onClick={() => goToPage(p)}
              >
                {p}
              </button>
            )
        )}
      </div>

      <button
        className={cn('nav-button', {
          'pointer-events-none opacity-50': page === totalPages
        })}
        onClick={() => goToPage(page + 1)}
        disabled={page === totalPages}
      >
        Next
        <Image src={arrowRightIcon} alt='next' height={16} width={16} />
      </button>
    </section>
  );
}