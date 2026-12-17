import { ArrowLeftIcon } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { css } from 'styled-system/css'
import { Container, Flex, HStack, Stack } from 'styled-system/jsx'
import { hstack } from 'styled-system/patterns'
import { prose } from 'styled-system/recipes'
import { Footer } from '~/components/marketing/footer'
import { Navbar } from '~/components/marketing/navbar'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'
import { getBlogPost, getBlogPostCategory, getBlogPostDate } from '~/lib/blog'

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function Page(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params
  const post = await getBlogPost(slug)

  if (!post) {
    return notFound()
  }

  const date = getBlogPostDate(post)

  return (
    <Flex
      direction="column"
      flex="1"
      minH="100%"
      height="100%"
      position="relative"
      backgroundImage="url(/images/pattern.svg)"
      backgroundRepeat="repeat-x"
    >
      <Navbar />
      <Container py={{ base: '16', md: '24' }} maxW="4xl" flex="1">
        <Stack pb="10" gap="3">
          <Link
            href="/blog"
            className={hstack({
              color: 'colorPalette.default',
              alignSelf: 'flex-start',
              gap: '1',
              _icon: {
                width: '4',
                height: '4',
              },
            })}
          >
            <ArrowLeftIcon />
            Back to Blog
          </Link>
          <Heading as="h1" size="5xl" mt="4">
            {post.title}
          </Heading>
          {post.excerpt && <Text color="fg.muted">{post.excerpt}</Text>}
          <HStack mt="4" gap="2" className={css({ color: 'fg.muted' })}>
            {post.authors[0]?.name && <Text>{post.authors[0].name}</Text>}
            <span>/</span>
            <time dateTime={date}>{formatDate(date)}</time>
            {getBlogPostCategory(post) && <span>/ {getBlogPostCategory(post)}</span>}
          </HStack>
        </Stack>

        <div
          className={css({
            borderBottomWidth: '1px',
            borderColor: 'border.muted',
            mb: '6',
            borderStyle: 'dashed',
          })}
        />

        <article className={prose({ size: 'base' })} dangerouslySetInnerHTML={{ __html: post.content_html ?? '' }} />
      </Container>

      <Footer />
    </Flex>
  )
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return {}

  const title = post.seo?.title ?? post.title
  const description = post.seo?.description ?? post.excerpt ?? ''
  const date = getBlogPostDate(post)
  const ogImage = typeof post.seo?.og_image === 'string' ? post.seo.og_image : post.seo?.og_image?.url

  return {
    title,
    description,
    openGraph: {
      url: `/blog/${slug}`,
      title,
      description,
      images: ogImage ?? '/og-image.png',
      type: 'article',
      publishedTime: date,
      authors: post.authors.map((author) => author.name),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ?? '/og-image.png',
    },
  }
}
