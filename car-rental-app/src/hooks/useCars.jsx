import { fetchCars } from '../services/carsService'
import useAsync from './useAsync'

export default function useCars() {
  return useAsync(fetchCars)
}