import { EnvironmentProvider } from '@kedataindo/solid/environment'
import { Usage } from './usage.tsx'

export const Basic = () => (
  <EnvironmentProvider>
    <Usage />
  </EnvironmentProvider>
)
