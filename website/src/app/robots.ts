import type { MetadataRoute } from 'next'
import { getPublicUrl } from '~/lib/public-url'

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: '*',
    allow: '/',
  },
  sitemap: `${getPublicUrl()}/sitemap.xml`,
})

export default robots
