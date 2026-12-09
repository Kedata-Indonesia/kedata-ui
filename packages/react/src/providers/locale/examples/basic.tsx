import { LocaleProvider } from '@kedataindo/react/locale'
import { Usage } from './usage.tsx'

export const Basic = () => {
  return (
    <LocaleProvider locale="ar-BH">
      <Usage />
    </LocaleProvider>
  )
}
