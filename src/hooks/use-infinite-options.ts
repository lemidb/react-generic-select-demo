import { useCallback } from "react"
import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query"

import type { Page, PageRequest } from "@/lib/mock-api"

interface UseInfiniteOptionsArgs<T> {
  queryKey: string
  fetchPage: (request: PageRequest) => Promise<Page<T>>
  search: string
  pageSize?: number
  latency?: number
}

export function useInfiniteOptions<T>({
  queryKey,
  fetchPage,
  search,
  pageSize = 20,
  latency,
}: UseInfiniteOptionsArgs<T>) {
  const query = useInfiniteQuery({
    queryKey: [queryKey, { search, pageSize, latency }],
    queryFn: ({ pageParam, signal }) =>
      fetchPage({ page: pageParam, pageSize, search, latency, signal }),
    initialPageParam: 1,
    getNextPageParam: ({ page, totalPages }) =>
      page < totalPages ? page + 1 : undefined,
    // Keep the old rows on screen while a new search loads.
    placeholderData: keepPreviousData,
  })

  const { fetchNextPage } = query
  const loadMore = useCallback(() => {
    // Ignore repeat calls while a page is already on its way.
    void fetchNextPage({ cancelRefetch: false })
  }, [fetchNextPage])

  return {
    options: query.data?.pages.flatMap((page) => page.items) ?? [],
    totalCount: query.data?.pages[0]?.totalCount ?? 0,
    loadMore,
    hasNextPage: query.hasNextPage,
    isFetching: query.isFetching,
    isFetchingNextPage: query.isFetchingNextPage,
  }
}
