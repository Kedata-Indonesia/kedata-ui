const BLOG_API = process.env.BLOG_API || 'https://cms.kedata.cloud/api/v1'
const BLOG_SITE_KEY = process.env.BLOG_SITE_KEY || 'kedata-ui'

export interface BlogTaxonomy {
  name: string
  slug: string
}

export interface BlogMedia {
  url: string
  alt_text: string | null
}

export interface BlogAuthor {
  name: string
}

export interface BlogPostSummary {
  id: string
  slug: string
  title: string
  excerpt: string | null
  published_at: string | null
  created_at: string
  cover: BlogMedia | null
  categories: BlogTaxonomy[]
  tags: BlogTaxonomy[]
  authors: BlogAuthor[]
}

export interface BlogPost extends BlogPostSummary {
  content_html: string | null
  updated_at: string | null
  seo: {
    title: string | null
    description: string | null
    canonical_url: string | null
    og_image: BlogMedia | string | null
  } | null
}

interface BlogEnvelope<T> {
  data: T
}

async function fetchBlog<T>(path: string): Promise<T | null> {
  const headers: Record<string, string> = {}
  if (process.env.CMS_API_KEY) headers['X-API-Key'] = process.env.CMS_API_KEY

  try {
    const res = await fetch(`${BLOG_API}/delivery/${BLOG_SITE_KEY}${path}`, {
      headers,
      next: { revalidate: 300 },
    })
    if (!res.ok) return null
    const json = (await res.json()) as BlogEnvelope<T | null>
    return json.data ?? null
  } catch {
    return null
  }
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  const localized = await fetchBlog<BlogPostSummary[]>('/posts?page=1&perPage=50&locale=en')
  if (localized?.length) return localized
  return (await fetchBlog<BlogPostSummary[]>('/posts?page=1&perPage=50')) ?? []
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const encoded = encodeURIComponent(slug)
  const localized = await fetchBlog<{ post: BlogPost }>(`/posts/${encoded}?locale=en`)
  if (localized?.post) return localized.post
  const fallback = await fetchBlog<{ post: BlogPost }>(`/posts/${encoded}`)
  return fallback?.post ?? null
}

export function getBlogPostDate(post: Pick<BlogPostSummary, 'published_at' | 'created_at'>) {
  return post.published_at ?? post.created_at
}

export function getBlogPostCategory(post: Pick<BlogPostSummary, 'categories' | 'tags'>) {
  return post.categories[0]?.name ?? post.tags[0]?.name
}
