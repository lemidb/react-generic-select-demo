export interface Page<T> {
  items: T[]
  page: number
  totalPages: number
  totalCount: number
}

export interface PageRequest {
  page: number
  pageSize: number
  search: string
  /** Simulated network delay in milliseconds. */
  latency?: number
  signal?: AbortSignal
}

function delay(ms: number, signal?: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal?.throwIfAborted()
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer)
        reject(signal.reason)
      },
      { once: true }
    )
  })
}

/**
 * Wraps an in-memory array in a paginated, searchable endpoint. Swap the
 * returned function for a real `fetch` and nothing else has to change.
 */
export function createMockApi<T>(
  rows: readonly T[],
  getSearchText: (row: T) => string
) {
  return async function fetchPage({
    page,
    pageSize,
    search,
    latency = 400,
    signal,
  }: PageRequest): Promise<Page<T>> {
    await delay(latency, signal)

    const term = search.trim().toLowerCase()
    const matches = term
      ? rows.filter((row) => getSearchText(row).toLowerCase().includes(term))
      : rows
    const start = (page - 1) * pageSize

    return {
      items: matches.slice(start, start + pageSize),
      page,
      totalPages: Math.max(1, Math.ceil(matches.length / pageSize)),
      totalCount: matches.length,
    }
  }
}
