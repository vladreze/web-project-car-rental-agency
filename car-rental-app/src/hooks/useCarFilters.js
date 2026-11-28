import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function useCarFilters() {
  const [params, setParams] = useSearchParams()

  const filters = useMemo(
    () => ({
      sort: params.get('sort') ?? 'featured',
      categories: params.getAll('category'),
      transmissions: params.getAll('transmission'),
      page: Number(params.get('page')) || 1,
    }),
    [params],
  )


  const setFilter = useCallback(
    (changes) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)

          Object.entries(changes).forEach(([key, value]) => {
            next.delete(key)
            const values = Array.isArray(value) ? value : [value]
            values.forEach((item) => {
              if (item !== '' && item != null) next.append(key, item)
            })
          })

          if (!('page' in changes)) next.delete('page')
          return next
        },
        { replace: true }, 
      )
    },
    [setParams],
  )

  const setPage = useCallback((page) => setFilter({ page: String(page) }), [setFilter])

  const reset = useCallback(() => setParams({}, { replace: true }), [setParams])

  return { filters, setFilter, setPage, reset }
}