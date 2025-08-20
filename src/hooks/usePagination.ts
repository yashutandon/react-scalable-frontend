import { useMemo, useState } from 'react'

export function usePagination(total: number, pageSize = 10) {
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const offset = (page - 1) * pageSize
  const limit = pageSize
  const range = useMemo(() => Array.from({ length: pages }, (_, i) => i + 1), [pages])
  return { page, setPage, pages, offset, limit, range } as const
}
