import CheckboxGroup from '../UI/CheckboxGroup'
import SearchBar from '../UI/SearchBar'
import { CATEGORIES, SORT_OPTIONS, TRANSMISSIONS } from '../../utils/carOptions'
import styles from '../../styles/CarFilters.module.css'

export default function CarFilters({
  query,
  onQueryChange,
  filters,
  onFilterChange,
  onReset,
}) {
  return (
    <section className={styles.panel} aria-label="Filter cars">
      <div className={styles.row}>
        <SearchBar
          value={query}
          onChange={onQueryChange}
          placeholder="Search by name"
        />

        <label className={styles.sort}>
          <span className={styles.label}>Sort by</span>
          <select
            value={filters.sort}
            onChange={(event) => onFilterChange({ sort: event.target.value })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.row}>
        <CheckboxGroup
          title="Car category"
          options={CATEGORIES}
          selected={filters.categories}
          onChange={(categories) => onFilterChange({ category: categories })}
        />
        <CheckboxGroup
          title="Transmission"
          options={TRANSMISSIONS}
          selected={filters.transmissions}
          onChange={(transmissions) => onFilterChange({ transmission: transmissions })}
        />
        <button type="button" className={styles.reset} onClick={onReset}>
          Clear filters
        </button>
      </div>
    </section>
  )
}
