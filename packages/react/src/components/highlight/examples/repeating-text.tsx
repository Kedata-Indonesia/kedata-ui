import { Highlight } from '@kedataindo/react/highlight'
import styles from 'styles/highlight.module.css'

export const RepeatingText = () => (
  <p className={styles.Text}>
    <Highlight
      className={styles.Mark}
      query="@github.com/Kedata-Indonesia/kedata-ui"
      text="Contact us at support@github.com/Kedata-Indonesia/kedata-ui or sales@github.com/Kedata-Indonesia/kedata-ui for assistance."
      matchAll
    />
  </p>
)
