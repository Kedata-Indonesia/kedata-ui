import { QrCode } from '@kedataindo/solid/qr-code'
import styles from 'styles/qr-code.module.css'

export const Overlay = () => {
  return (
    <QrCode.Root
      class={styles.Root}
      defaultValue="http://github.com/Kedata-Indonesia/kedata-ui"
      encoding={{ ecc: 'H' }}
    >
      <QrCode.Frame class={styles.Frame}>
        <QrCode.Pattern class={styles.Pattern} />
      </QrCode.Frame>
      <QrCode.Overlay class={styles.Overlay}>
        <img src="https://github.com/Kedata-Indonesia/kedata-ui/icon-192.png" alt="Kedata UI Logo" />
      </QrCode.Overlay>
    </QrCode.Root>
  )
}
