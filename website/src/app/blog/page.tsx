import { ArrowUpRightIcon } from 'lucide-react'
import NextLink from 'next/link'
import { css } from 'styled-system/css'
import { Box, Container, Flex, Grid, Stack } from 'styled-system/jsx'
import { BlogList } from '~/components/blog-list'
import { Footer } from '~/components/marketing/footer'
import { Navbar } from '~/components/marketing/navbar'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'
import { getBlogPostCategory, getBlogPostDate, getBlogPosts } from '~/lib/blog'

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export default async function Page() {
  const posts = await getBlogPosts()
  const latest = posts[0]

  const items = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: getBlogPostDate(post),
    category: getBlogPostCategory(post),
    image: post.cover?.url,
  }))

  return (
    <Flex direction="column" flex="1" minH="100%">
      <Navbar />

      <Box as="section" bg="#0B0F19" color="white" borderBottomWidth="1px" borderColor="white/10">
        <Container py={{ base: '12', md: '20' }}>
          <Grid
            gridTemplateColumns={{ base: '1fr', lg: '1.15fr 0.85fr' }}
            gap={{ base: '8', lg: '16' }}
            alignItems={{ lg: 'center' }}
          >
            <Stack gap="4">
              <Text
                textStyle="sm"
                fontWeight="semibold"
                letterSpacing="widest"
                textTransform="uppercase"
                color="#60A5FA"
              >
                Blog
              </Text>
              <Heading
                as="h1"
                size={{ base: '3xl', md: '5xl' }}
                fontWeight="semibold"
                letterSpacing="tight"
                color="white"
              >
                Notes from the team
              </Heading>
              <Text textStyle="lg" color="white/70" maxW="2xl">
                This blog is the official source for the updates from the Kedata UI team
              </Text>
            </Stack>

            {latest && (
              <Box rounded="2xl" borderWidth="1px" borderColor="white/20" bg="white/5" p={{ base: '6', sm: '7' }}>
                <Text
                  textStyle="xs"
                  fontWeight="semibold"
                  letterSpacing="widest"
                  textTransform="uppercase"
                  color="#60A5FA"
                >
                  Latest article
                </Text>
                <NextLink href={`/blog/${latest.slug}`} className={`${css({ display: 'block' })} group`}>
                  <Text
                    mt="4"
                    textStyle={{ base: 'lg', sm: 'xl' }}
                    fontWeight="semibold"
                    lineHeight="snug"
                    color="white"
                    transition="color 0.2s"
                    _groupHover={{ color: '#60A5FA' }}
                  >
                    {latest.title}
                  </Text>
                  <Text mt="3" textStyle="xs" textTransform="uppercase" letterSpacing="wide" color="white/50">
                    {getBlogPostCategory(latest) ?? 'Blog'} · {formatDate(getBlogPostDate(latest))}
                  </Text>
                  <Flex
                    mt="4"
                    alignItems="center"
                    gap="1.5"
                    textStyle="xs"
                    textTransform="uppercase"
                    letterSpacing="wide"
                    color="#60A5FA"
                  >
                    Read article <ArrowUpRightIcon size={14} />
                  </Flex>
                </NextLink>
                <Flex
                  mt="6"
                  pt="5"
                  borderTopWidth="1px"
                  borderColor="white/15"
                  justifyContent="space-between"
                  alignItems="baseline"
                  textStyle="sm"
                >
                  <Text textStyle="xs" textTransform="uppercase" letterSpacing="wide" color="white/50">
                    Articles published
                  </Text>
                  <Text color="white/80">{posts.length}</Text>
                </Flex>
              </Box>
            )}
          </Grid>
        </Container>
      </Box>

      <Container maxW="6xl" flex="1">
        <BlogList items={items} />
      </Container>

      <Footer />
    </Flex>
  )
}

export const metadata = {
  title: 'Blog',
  description: 'This blog is the official source for the updates from the Kedata UI team',
}
