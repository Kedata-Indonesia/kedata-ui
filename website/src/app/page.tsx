import { Box } from 'styled-system/jsx'
import { Community } from '~/components/marketing/community'
import { Footer } from '~/components/marketing/footer'
import { Hero } from '~/components/marketing/hero'
import { Highlights } from '~/components/marketing/highlights'
import { Navbar } from '~/components/marketing/navbar'
import { Showcases } from '~/components/marketing/showcases'
import { Universe } from '~/components/marketing/universe'

export default function Home() {
  return (
    <Box minH="100%" position="relative">
      <Box
        position="absolute"
        display={{ base: 'none', sm: 'block' }}
        inset="0"
        height="830px"
        background="radial-gradient(42.48% 42.48% at calc(50% + 100vw / 2) center, #3B82F6 0%, rgba(59, 130, 246, 0) 100%)"
        filter="blur(282px)"
        pointerEvents="none"
      />
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Showcases />
        <Universe />
        <Community />
      </main>
      <Footer />
    </Box>
  )
}
