import { useParams } from 'react-router-dom'
import useCar from '../hooks/useCar'
import Loader from '../components/UI/Loader'
import ErrorMessage from '../components/UI/ErrorMessage'

export default function CarDetailsPage() {
  const { carId } = useParams()
  const { data: car, loading, error, retry } = useCar(carId)

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error.message} onRetry={retry} />

  return (
    <div>
      <h2>{car.name}</h2>
      <p>{car.category} · {car.transmission} · {car.seats} місць</p>
      <p>${car.pricePerDay} / день</p>
    </div>
  )
}