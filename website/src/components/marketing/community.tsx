import { Box, Container, Stack } from 'styled-system/jsx'
import { AvatarGroup } from '~/components/ui/avatar-group'
import { Button } from '~/components/ui/button'
import { Heading } from '~/components/ui/heading'
import { Text } from '~/components/ui/text'

const contributors = [
  {
    name: 'Kedata Indonesia',
    src: 'https://github.com/Kedata-Indonesia.png?size=96',
  },
]

export const Community = () => {
  return (
    <Container py={{ base: '16', md: '24' }}>
      <Box
        bg="bg.default"
        borderRadius="l3"
        px={{ base: '6', md: '16' }}
        py={{ base: '10', md: '16' }}
        borderWidth="1px"
      >
        <Stack direction={{ base: 'column', md: 'row' }} justify="space-between" gap={{ base: '8', md: '12' }}>
          <Stack gap="8">
            <Stack gap="5" maxW="2xl">
              <Heading as="h2" textStyle="3xl" fontWeight="semibold">
                Join the Kedata UI Community
              </Heading>
              <Text textStyle={{ base: 'lg', md: 'xl' }} color="fg.muted">
                Questions, ideas, and bug reports are welcome on GitHub.
              </Text>
            </Stack>
            <AvatarGroup avatars={contributors} />
          </Stack>
          <Stack gap="3" flexShrink={0} direction={{ base: 'column-reverse', lg: 'row' }} justify="start">
            <Button size={{ base: 'lg', md: 'xl' }} asChild>
              <a href="https://github.com/Kedata-Indonesia/kedata-ui" target="_blank" rel="noopener noreferrer">
                Open GitHub
              </a>
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Container>
  )
}
