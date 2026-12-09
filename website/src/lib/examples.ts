import 'server-only'
import { pages } from '.velite'
import { getAllComponents } from './example-utils'
import { getSidebarGroups } from './sidebar'

export interface Example {
  id: string
  title: string
  description: string
  category: string
}

export interface ExampleGroup {
  id: string
  title: string
  items: Example[]
}

const COMPONENT_SLUG_PREFIX = 'components/'

/** Components that have runnable examples in `packages/react`. */
const getExampleComponents = async (): Promise<Set<string>> => new Set(await getAllComponents('react'))

export const fetchExamplesGroupedByCategory = async (): Promise<ExampleGroup[]> => {
  const components = await getExampleComponents()

  return getSidebarGroups()
    .flatMap((group) => {
      const items = group.items
        .filter((item) => item.slug.startsWith(COMPONENT_SLUG_PREFIX))
        .filter((item) => components.has(item.id))
        .map<Example>((item) => ({
          id: item.id,
          title: item.title,
          description: pages.find((page) => page.slug === item.slug)?.description ?? '',
          category: group.title,
        }))

      return items.length > 0 ? [{ id: group.title, title: group.title, items }] : []
    })
    .sort((a, b) => a.title.localeCompare(b.title))
}

export const fetchExamples = async (): Promise<Example[]> =>
  (await fetchExamplesGroupedByCategory()).flatMap((group) => group.items)

export const fetchExample = async (id: string): Promise<Example | null> =>
  (await fetchExamples()).find((example) => example.id === id) ?? null
