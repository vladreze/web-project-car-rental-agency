import { useCallback } from 'react'
import { fetchCarById } from '../services/carsService'
import useAsync from './useAsync'

export default function useCar(id) {
  const loader = useCallback(() => fetchCarById(id), [id])
  return useAsync(loader)
}