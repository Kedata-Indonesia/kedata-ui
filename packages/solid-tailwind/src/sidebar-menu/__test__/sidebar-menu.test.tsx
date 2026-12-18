import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, test, expect, vi } from 'vitest'
import { SidebarMenu } from '../index'
import type { SidebarMenuItem } from '../index.types'

const items: SidebarMenuItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'settings',
    label: 'Settings',
    children: [
      { id: 'profile', label: 'Profile' },
      { id: 'users', label: 'Users', disabled: true },
    ],
  },
]

describe('SidebarMenu', () => {
  test('renders leaf link with active state', () => {
    render(() => <SidebarMenu items={items} activeId="home" />)

    const link = screen.getByRole('link', { name: 'Home' })
    expect(link).toHaveAttribute('href', '/')
    expect(link).toHaveAttribute('aria-current', 'page')
  })

  test('toggles nested items', () => {
    const onOpenChange = vi.fn()
    render(() => <SidebarMenu items={items} onOpenChange={onOpenChange} />)

    const trigger = screen.getByRole('button', { name: 'Settings' })
    expect(screen.getByText('Profile').closest('[data-open]')).toHaveAttribute('data-open', 'false')
    fireEvent.click(trigger)

    expect(screen.getByText('Profile').closest('[data-open]')).toHaveAttribute('data-open', 'true')
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(onOpenChange).toHaveBeenCalledWith(['settings'])
  })

  test('respects defaultOpenIds and selects leaf items', () => {
    const onSelect = vi.fn()
    render(() => <SidebarMenu items={items} defaultOpenIds={['settings']} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('button', { name: 'Profile' }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'profile' }))
  })

  test('does not select disabled item', () => {
    const onSelect = vi.fn()
    render(() => <SidebarMenu items={items} defaultOpenIds={['settings']} onSelect={onSelect} />)

    const disabled = screen.getByRole('button', { name: 'Users' })
    expect(disabled).toBeDisabled()
    fireEvent.click(disabled)
    expect(onSelect).not.toHaveBeenCalled()
  })
})
