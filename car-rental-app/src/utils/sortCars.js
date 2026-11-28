const COMPARATORS = {
  'price-asc': (a, b) => a.pricePerDay - b.pricePerDay,
  'price-desc': (a, b) => b.pricePerDay - a.pricePerDay,
  'rating-desc': (a, b) => b.rating - a.rating,
  'name-asc': (a, b) => a.name.localeCompare(b.name),
}

export function sortCars(cars, sortKey) {
  const compare = COMPARATORS[sortKey]
  if (!compare) return cars 
  return [...cars].sort(compare) 
}