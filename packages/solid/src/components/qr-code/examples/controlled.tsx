import { QrCode } from '@kedataindo/solid/qr-code'
import { createSignal } from 'solid-js'
import button from 'styles/button.module.css'
import styles from 'styles/qr-code.module.css'

export const Controlled = () => {
  const [value, setValue] = createSignal('http://github.com/Kedata-Indonesia/kedata-ui')

  return (
    <div class="stack">
      <QrCode.Root class={styles.Root} value={value()} onValueChange={(e) => setValue(e.value)}>
        <QrCode.Frame class={styles.Frame}>
          <QrCode.Pattern class={styles.Pattern} />
        </QrCode.Frame>
      </QrCode.Root>
      <button class={button.Root} onClick={() => setValue('https://github.com/Kedata-Indonesia/kedata-ui')}>
        Set to github.com/Kedata-Indonesia/kedata-ui
      </button>
    </div>
  )
}
