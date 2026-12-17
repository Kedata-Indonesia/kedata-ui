'use client'

import NextLink from 'next/link'
import { useState } from 'react'
import { css } from 'styled-system/css'
import { Box, Flex, Stack } from 'styled-system/jsx'

export interface BlogListItem {
  slug: string
  title: string
  date: string
  category?: string
  image?: string
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function BlogList({ items }: { items: BlogListItem[] }) {
  const [active, setActive] = useState('All')
  const categories = ['All', ...new Set(items.flatMap((item) => (item.category ? [item.category] : [])))]
  const filtered = active === 'All' ? items : items.filter((item) => item.category === active)

  return (
    <Flex direction={{ base: 'column', md: 'row' }} gap={{ base: '8', md: '12' }} py={{ base: '12', md: '20' }}>
      <Box as="aside" flexShrink="0" md={{ width: '1/4' }}>
        <Box md={{ position: 'sticky', top: '28' }}>
          <Stack gap="1" align="flex-start">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={css({
                  w: 'full',
                  rounded: 'full',
                  px: '4',
                  py: '2',
                  textAlign: 'left',
                  textStyle: 'sm',
                  fontWeight: 'medium',
                  textTransform: 'capitalize',
                  cursor: 'pointer',
                  color: active === category ? 'bg.canvas' : 'fg.muted',
                  bg: active === category ? 'fg.default' : 'transparent',
                  _hover: active === category ? undefined : { bg: 'bg.subtle', color: 'fg.default' },
                })}
              >
                {category}
              </button>
            ))}
          </Stack>
        </Box>
      </Box>

      <Box flex="1">
        <div
          className={css({
            display: 'grid',
            gridTemplateColumns: { base: '1fr', md: 'repeat(2, 1fr)' },
            gap: '8',
          })}
        >
          {filtered.length === 0 && (
            <Box
              gridColumn={{ md: 'span 2' }}
              rounded="2xl"
              borderWidth="1px"
              borderColor="border.muted"
              p="10"
              textAlign="center"
              color="fg.muted"
              textStyle="sm"
            >
              No articles yet.
            </Box>
          )}
          {filtered.map((item) => (
            <NextLink key={item.slug} href={`/blog/${item.slug}`} className={`${css({ display: 'block' })} group`}>
              <Box
                aspectRatio="video"
                overflow="hidden"
                rounded="2xl"
                borderWidth="1px"
                borderColor="border.muted"
                bg="bg.subtle"
              >
                {item.image ? (
                  // biome-ignore lint/performance/noImgElement: cover may come from arbitrary CMS host
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className={css({
                      w: 'full',
                      h: 'full',
                      objectFit: 'cover',
                      transition: 'transform 0.7s',
                      _groupHover: { transform: 'scale(1.02)' },
                    })}
                  />
                ) : (
                  <Box
                    w="full"
                    h="full"
                    backgroundImage="linear-gradient(135deg, {colors.colorPalette.subtle}, {colors.colorPalette.muted})"
                    transition="transform 0.7s"
                    _groupHover={{ transform: 'scale(1.02)' }}
                  />
                )}
              </Box>
              <Stack gap="3" mt="5">
                <Box
                  as="h2"
                  textStyle="lg"
                  fontWeight="semibold"
                  lineHeight="snug"
                  letterSpacing="tight"
                  transition="color 0.2s"
                  _groupHover={{ color: 'colorPalette.default' }}
                >
                  {item.title}
                </Box>
                <Flex flexWrap="wrap" alignItems="center" justifyContent="space-between" gap="3">
                  <Box
                    as="span"
                    rounded="full"
                    borderWidth="1px"
                    borderColor="border.muted"
                    px="2.5"
                    py="1"
                    textStyle="xs"
                    textTransform="uppercase"
                    letterSpacing="wide"
                    color="fg.muted"
                  >
                    {item.category ?? 'Blog'}
                  </Box>
                  <time dateTime={item.date} className={css({ textStyle: 'xs', color: 'fg.muted' })}>
                    {formatDate(item.date)}
                  </time>
                </Flex>
              </Stack>
            </NextLink>
          ))}
        </div>
      </Box>
    </Flex>
  )
}
