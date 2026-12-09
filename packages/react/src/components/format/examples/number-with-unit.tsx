import { Format } from '@kedataindo/react/format'
import styles from 'styles/format.module.css'

export const NumberWithUnit = () => {
  return (
    <span className={styles.Value}>
      <Format.Number value={384.4} style="unit" unit="kilometer" />
    </span>
  )
}
