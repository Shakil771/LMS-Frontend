import { useSearchParams } from 'react-router-dom';
import { useCallback } from 'react';

/**
 * Syncs pagination state (page, limit) with the URL's query string so
 * pagination survives refreshes and is shareable/bookmarkable.
 */
export const usePagination = (defaultLimit = 12) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = parseInt(searchParams.get('page'), 10) || 1;
  const limit = parseInt(searchParams.get('limit'), 10) || defaultLimit;

  const setPage = useCallback(
    (newPage) => {
      const params = new URLSearchParams(searchParams);
      params.set('page', newPage);
      setSearchParams(params);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [searchParams, setSearchParams]
  );

  return { page, limit, setPage };
};
