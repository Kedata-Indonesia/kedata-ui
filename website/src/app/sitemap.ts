import type { MetadataRoute } from 'next'
import { fetchExamples } from '~/lib/examples'
import { getPublicUrl } from '~/lib/public-url'
import { getSidebarGroups } from '~/lib/sidebar'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const docsPages = getSidebarGroups()
    .flatMap((group) => group.items)
    .map((page) => ({ url: `${getPublicUrl()}/docs/${page.slug}` }))

  const examples = await fetchExamples()
  const examplePages = examples.map((example) => ({ url: `${getPublicUrl()}/examples/${example.id}` }))

  return [{ url: getPublicUrl() }, ...docsPages, ...examplePages]
}
