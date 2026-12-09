import { useErrorList } from './useErrorList'
import type { ErrorListProps } from './index.types'

export function ErrorList(props: ErrorListProps) {
  const api = useErrorList(props)

  return (
    <ul {...api.getRootProps()}>
      {api.errors?.map((error, index) => (
        <li key={index} {...api.getItemProps()}>
          {error}
        </li>
      ))}
      {api.children}
    </ul>
  )
}
