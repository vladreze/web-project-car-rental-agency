import styles from '../../styles/Pagination.module.css'

function getPageItems(current, total) {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)

  return pages.flatMap((page, index) => {
    const gap = index > 0 && page - pages[index - 1] > 1
    return gap ? [`gap-${page}`, page] : [page]
  })
}

export default function Pagination({ currentPage, totalPages, onChange }) {
  if (totalPages <= 1) return null

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button className={styles.button} type="button" disabled={currentPage === 1} onClick={() => onChange(currentPage - 1)}>Prev</button>
      {getPageItems(currentPage, totalPages).map((page) => typeof page === 'number'
        ? <button key={page} className={page === currentPage ? styles.active : styles.button} type="button" aria-current={page === currentPage ? 'page' : undefined} onClick={() => onChange(page)}>{page}</button>
        : <span className={styles.gap} key={page}>…</span>)}
      <button className={styles.button} type="button" disabled={currentPage === totalPages} onClick={() => onChange(currentPage + 1)}>Next</button>
    </nav>
  )
}
