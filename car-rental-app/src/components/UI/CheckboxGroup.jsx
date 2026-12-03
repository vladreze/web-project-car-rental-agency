import styles from '../../styles/CheckboxGroup.module.css'

export default function CheckboxGroup({ title, options, selected, onChange }) {
  const handleToggle = (option) => {
    const next = selected.includes(option)
      ? selected.filter((item) => item !== option) 
      : [...selected, option] 
    onChange(next)
  }

  return (
    <fieldset className={styles.group}>
      <legend className={styles.title}>{title}</legend>
      {options.map((option) => (
        <label key={option} className={styles.option}>
          <input
            type="checkbox"
            checked={selected.includes(option)}
            onChange={() => handleToggle(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </fieldset>
  )
}