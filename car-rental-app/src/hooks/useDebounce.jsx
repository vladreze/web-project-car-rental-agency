import { useEffect, useState } from 'react'

export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timerId = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timerId) // нова літера скасовує старий таймер
  }, [value, delay])

  return debounced
}