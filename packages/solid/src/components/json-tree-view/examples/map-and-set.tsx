import { JsonTreeView } from '@kedataindo/solid/json-tree-view'
import { ChevronRightIcon } from 'lucide-solid'
import styles from 'styles/json-tree-view.module.css'

const data = new Map<string, any>([
  ['name', 'kedata-json-tree'],
  ['license', 'MIT'],
  ['elements', new Set(['kedata', 123, false, true, null, undefined, 456n])],
  [
    'nested',
    new Map<string, any>([
      [
        'taglines',
        new Set([
          { name: 'kedata', feature: 'headless components' },
          { name: 'kedata', feature: 'framework agnostic' },
          { name: 'kedata', feature: 'accessible by default' },
        ]),
      ],
    ]),
  ],
])

export const MapAndSet = () => {
  return (
    <JsonTreeView.Root defaultExpandedDepth={1} class={styles.Root} data={data}>
      <JsonTreeView.Tree class={styles.Tree} arrow={<ChevronRightIcon />} />
    </JsonTreeView.Root>
  )
}
