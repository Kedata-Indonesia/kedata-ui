import { describe, it, expect, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { SidebarMenu } from '../SidebarMenu'
import type { SidebarMenuItem } from '../index.types'

const items: SidebarMenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
  },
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
  it('renders leaf links and active state', () => {
    render(<SidebarMenu items={items} activeId="dashboard" />)

    const link = screen.getByRole('link', { name: 'Dashboard' })
    expect(link).toHaveAttribute('href', '/dashboard')
    expect(link).toHaveAttribute('aria-current', 'page')
    expect(link).toHaveAttribute('data-active', 'true')
  })

  it('toggles nested items and calls onOpenChange', () => {
    const onOpenChange = vi.fn()
    render(<SidebarMenu items={items} onOpenChange={onOpenChange} />)

    const trigger = screen.getByRole('button', { name: 'Settings' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Profile').closest('[data-open]')).toHaveAttribute('data-open', 'false')

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Profile').closest('[data-open]')).toHaveAttribute('data-open', 'true')
    expect(onOpenChange).toHaveBeenCalledWith(['settings'])

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText('Profile').closest('[data-open]')).toHaveAttribute('data-open', 'false')
  })

  it('respects defaultOpenIds and calls onSelect for leaves', () => {
    const onSelect = vi.fn()
    render(<SidebarMenu items={items} defaultOpenIds={['settings']} onSelect={onSelect} />)

    fireEvent.click(screen.getByRole('button', { name: 'Profile' }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: 'profile' }))
  })

  it('does not select or toggle disabled items', () => {
    const onSelect = vi.fn()
    render(<SidebarMenu items={items} defaultOpenIds={['settings']} onSelect={onSelect} />)

    const disabled = screen.getByRole('button', { name: 'Users' })
    expect(disabled).toBeDisabled()
    fireEvent.click(disabled)
    expect(onSelect).not.toHaveBeenCalled()
  })
})
