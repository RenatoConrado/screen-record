'use client';
import DropdownList from '@/components/DropdownList';
import { Image } from 'next/dist/client/image-component';
import { useCallback, useEffect, useState } from 'react';
import { arrowDownIcon, hamburguerIcon, searchIcon as searchIcon } from '@/utils/icons';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { changeUrlParams } from '@/lib/functions/utils';
import { Filters, type Filter } from '@/lib/functions/queryDatabase';

export default function Searchbar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const path = usePathname();

  const pushRoute = useCallback((obj: Record<string, string>) =>
    router.push(
      changeUrlParams(searchParams, obj, path)
    ), [path, router, searchParams]
  );

  const queryFromParams = searchParams.get('query') || '';
  const filterFromParams = Filters.find(f => f === searchParams.get('filter')) || 'Most Recent';

  const [query, setQuery] = useState(queryFromParams);
  const [filter, setFilter] = useState<Filter>(filterFromParams);

  useEffect(() => {
    if (query !== queryFromParams)
      setQuery(queryFromParams);
    if (filter !== filterFromParams)
      setFilter(filterFromParams);
  }, [queryFromParams, filterFromParams, query, filter]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (query === queryFromParams)
        return;

      pushRoute({ query });
    }, 500);

    return () => clearTimeout(timeout);
  }, [pushRoute, query, queryFromParams]);

  const handleFilterChange = useCallback((filter: unknown) => {
    const newFilter = Filters.find((f) => f === filter) || 'Most Recent';
    setFilter(newFilter);
    pushRoute({ filter: newFilter });
  }, [pushRoute]);

  return (
    <section className='search-filter'>
      <div className='search'>
        <input
          type='text'
          placeholder='Search video, tags, folders...'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Image src={searchIcon} alt='search icon' height={16} width={16} />
      </div>
      <DropdownList
        options={Filters}
        selectedOption={filter}
        onChange={handleFilterChange}
      >
        <div className='filter-trigger'>
          <figure>
            <Image
              src={hamburguerIcon}
              alt='hamburguer'
              height={14}
              width={14}
            />
            <span>{filter}</span>
          </figure>
          <Image
            src={arrowDownIcon}
            alt='arrow down'
            height={20}
            width={20}
          />
        </div>
      </DropdownList>
    </section>
  );
}
