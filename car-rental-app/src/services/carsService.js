import carsData from '../data/cars.json'

export async function fetchCars() {
  return carsData
}

export async function fetchCarById(id) {
  const car = carsData.find((item) => item.id === id)
  if (!car) {
    throw new Error(`Автомобіль з id "${id}" не знайдено`)
  }
  return car
}