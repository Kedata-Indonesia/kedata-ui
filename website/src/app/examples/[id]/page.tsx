import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Box, Container, Stack } from 'styled-system/jsx'
import { stack } from 'styled-system/patterns'
import { Example } from '~/components/example'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'
import { getComponentExamples } from '~/lib/example-utils'
import { fetchExample } from '~/lib/examples'
import { getFramework } from '~/lib/frameworks'

interface Props {
  params: Promise<{ id: string }>
}

export default async function Page(props: Props) {
  const { id } = await props.params
  const example = await fetchExample(id)
  if (!example) notFound()

  const framework = await getFramework()
  const variants = await getComponentExamples(framework, id)

  return (
    <Container display="flex" py="12" gap="8" justifyContent="center">
      <Stack gap="16" px={{ base: '0', xl: '8' }} width="full">
        <Box maxW="61rem" mx="auto" width="full">
          <article
            className={stack({
              lineHeight: '1.75',
              color: 'var(--colors-prose-body)',
              mb: '10',
            })}
          >
            <Heading as="h1" fontWeight="bold" textStyle="4xl">
              {example.title}
            </Heading>
            <Text color="fg.muted">{example.description}</Text>
          </article>
          <Stack gap="12">
            {variants.length > 0 ? (
              variants.map((variant) => <Example key={variant} id={variant} component={id} />)
            ) : (
              <Text color="fg.muted">No examples for {framework} yet.</Text>
            )}
          </Stack>
        </Box>
      </Stack>
    </Container>
  )
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const { id } = await props.params
  const example = await fetchExample(id)
  if (!example) return {}
  return {
    title: example.title,
    description: example.description,
  }
}
