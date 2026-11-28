import { useCallback, useEffect, useState } from 'react'

export default function useAsync(asyncFn) {
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: true,
  })
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => {
    setState({ data: null, error: null, loading: true })
    setAttempt((n) => n + 1)
  }, [])

  useEffect(() => {
    let ignore = false

    asyncFn()
      .then((data) => {
        if (!ignore) setState({ data, error: null, loading: false })
      })
      .catch((error) => {
        if (!ignore) setState({ data: null, error, loading: false })
      })

    return () => {
      ignore = true
    }
  }, [asyncFn, attempt])

  return { ...state, retry }
}