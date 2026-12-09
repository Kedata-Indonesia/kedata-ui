import { QrCode } from '@kedataindo/react/qr-code'
import styles from 'styles/qr-code.module.css'

export const Overlay = () => {
  return (
    <QrCode.Root
      className={styles.Root}
      defaultValue="http://github.com/Kedata-Indonesia/kedata-ui"
      encoding={{ ecc: 'H' }}
    >
      <QrCode.Frame className={styles.Frame}>
        <QrCode.Pattern className={styles.Pattern} />
      </QrCode.Frame>
      <QrCode.Overlay className={styles.Overlay}>
        <img src="https://github.com/Kedata-Indonesia/kedata-ui/icon-192.png" alt="Kedata UI Logo" />
      </QrCode.Overlay>
    </QrCode.Root>
  )
}
