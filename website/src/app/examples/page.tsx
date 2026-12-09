import type { Metadata } from 'next'
import NextLink from 'next/link'
import { css } from 'styled-system/css'
import { Container, Grid, Stack } from 'styled-system/jsx'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'
import { fetchExamplesGroupedByCategory } from '~/lib/examples'

export const metadata: Metadata = {
  title: 'Examples',
  description: 'Runnable examples for every Kedata UI component.',
}

export default async function Page() {
  const groups = await fetchExamplesGroupedByCategory()

  return (
    <Container display="flex" py="12" gap="8" justifyContent="center">
      <Stack gap="16" px={{ base: '0', xl: '8' }} width="full">
        <Stack gap="4" maxW="61rem" mx="auto" width="full">
          <Heading as="h1" fontWeight="bold" textStyle="4xl">
            Examples
          </Heading>
          <Text color="fg.muted">Runnable examples for every Kedata UI component.</Text>
        </Stack>
        {groups.map((group) => (
          <Stack key={group.id} gap="6" maxW="61rem" mx="auto" width="full">
            <Heading as="h2" textStyle="2xl">
              {group.title}
            </Heading>
            <Grid columns={{ base: 1, sm: 2, md: 3 }} gap="8">
              {group.items.map((example) => (
                <NextLink key={example.id} href={`/examples/${example.id}`} className={link}>
                  <Text fontWeight="medium">{example.title}</Text>
                  <Text color="fg.muted" textStyle="sm">
                    {example.description}
                  </Text>
                </NextLink>
              ))}
            </Grid>
          </Stack>
        ))}
      </Stack>
    </Container>
  )
}

const link = css({
  borderRadius: 'lg',
  borderWidth: '1px',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5',
  p: '4',
  transitionDuration: 'normal',
  transitionProperty: 'border-color, box-shadow',
  transitionTimingFunction: 'default',
  _hover: {
    borderColor: 'colorPalette.default',
    boxShadow: '0 0 0 1px var(--colors-accent-default)',
  },
  _focusVisible: {
    outline: 'none',
    borderColor: 'colorPalette.default',
    boxShadow: '0 0 0 1px var(--colors-accent-default)',
  },
})
