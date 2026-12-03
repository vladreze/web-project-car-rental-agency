import { useMemo, useState } from "react";
import CarFilters from "../components/Cars/CarFilters";
import CarGrid from "../components/Cars/CarGrid";
import ErrorMessage from "../components/UI/ErrorMessage";
import Loader from "../components/UI/Loader";
import Pagination from "../components/UI/Pagination";
import useCarFilters from "../hooks/useCarFilters";
import useCars from "../hooks/useCars";
import useDebounce from "../hooks/useDebounce";
import { filterCars } from "../utils/filterCars";
import { sortCars } from "../utils/sortCars";
import { paginate } from "../utils/paginate";
import styles from "../styles/CarsPage.module.css";

export default function CarsPage() {
  const { data: cars, loading, error, retry } = useCars();
  const { filters, setFilter, setPage, reset } = useCarFilters();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const visibleCars = useMemo(() => {
    if (!cars) return [];
    const filtered = filterCars(cars, {
      query: debouncedQuery,
      categories: filters.categories,
      transmissions: filters.transmissions,
    });
    return sortCars(filtered, filters.sort);
  }, [
    cars,
    debouncedQuery,
    filters.categories,
    filters.transmissions,
    filters.sort,
  ]);

  const handleReset = () => {
    setQuery("");
    reset();
  };


  const { items, totalPages, currentPage } = paginate(visibleCars, filters.page);

  return (
    <section id="catalog" className={styles.pageSection}>
      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error.message} onRetry={retry} />
      ) : (
        <>
          <header className={styles.header}>
            <div>
              <p className={styles.eyebrow}>Our collection</p>
              <h1 className={styles.title}>Cars catalog</h1>
            </div>
            <p className={styles.count}>{visibleCars.length} cars available</p>
          </header>

          <div className={styles.catalogLayout}>
            <aside className={styles.filtersAside}>
              <CarFilters
                query={query}
                onQueryChange={setQuery}
                filters={filters}
                onFilterChange={setFilter}
                onReset={handleReset}
              />
            </aside>
            <div className={styles.results}>
              <CarGrid cars={items} />
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={setPage}
              />
            </div>
          </div>
        </>
      )}
    </section>
  );
}
