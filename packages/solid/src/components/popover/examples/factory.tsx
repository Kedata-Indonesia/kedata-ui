import { kedata } from '@kedataindo/solid/factory'

export const Factory = () => (
  <kedata.span
    asChild={(props) => (
      <a href="#" {...props()}>
        Kedata UI
      </a>
    )}
  />
)
