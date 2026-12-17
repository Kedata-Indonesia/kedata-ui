'use client'
import { Collapsible } from '@kedataindo/react/collapsible'
import { ChevronRightIcon } from 'lucide-react'
import NextLink from 'next/link'
import { Icon } from '~/components/ui/icon'
import { recipe } from './sidebar.recipe'

const styles = recipe()

export const StudioSidebar = () => {
  return (
    <nav>
      <ul className={styles.root}>
        <li className={styles.group}>
          <Collapsible.Root defaultOpen>
            <Collapsible.Trigger className={styles.trigger}>
              <span>Studio</span>
              <Icon size="sm" className={styles.indicator}>
                <ChevronRightIcon />
              </Icon>
            </Collapsible.Trigger>
            <Collapsible.Content>
              <ul>
                <li>
                  <NextLink href="/studio" aria-current="page" className={styles.link}>
                    Custom Form
                  </NextLink>
                </li>
              </ul>
            </Collapsible.Content>
          </Collapsible.Root>
        </li>
      </ul>
    </nav>
  )
}
