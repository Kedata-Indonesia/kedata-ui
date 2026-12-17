import type { Metadata } from 'next'
import { Flex } from 'styled-system/jsx'
import { layout } from 'styled-system/recipes'
import { Navbar } from '~/components/navigation/navbar'
import { getFramework } from '~/lib/frameworks'
import { SidebarContainer } from '~/components/navigation/sidebar-container'
import { StudioSidebar } from '~/components/navigation/studio-sidebar'
import { StudioClient } from '~/components/studio-client'

export const metadata: Metadata = {
  title: 'Studio',
  description: 'Visual builder for @kedataindo/custom-form schemas.',
}

const styles = layout()

export default async function Page() {
  const framework = await getFramework()

  return (
    <>
      <header>
        <Navbar />
      </header>
      <Flex pt={{ base: '28', md: '16' }}>
        <SidebarContainer className={styles.aside}>
          <StudioSidebar />
        </SidebarContainer>
        <main className={styles.main}>
          <StudioClient framework={framework} />
        </main>
      </Flex>
    </>
  )
}
