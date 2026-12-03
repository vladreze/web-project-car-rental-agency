export function filterCars(cars, { query, categories, transmissions }) {
  const text = query.trim().toLowerCase();

  return cars.filter((car) => {
    if (text && !car.name.toLowerCase().includes(text)) return false;
    if (categories.length > 0 && !categories.includes(car.category))
      return false;
    if (transmissions.length > 0 && !transmissions.includes(car.transmission))
      return false;
    return true;
  });
}
