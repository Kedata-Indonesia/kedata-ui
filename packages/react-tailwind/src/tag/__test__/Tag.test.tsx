import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Tag } from '../Tag'

describe('Tag', () => {
  it('renders children', () => {
    render(<Tag>Tag Label</Tag>)
    expect(screen.getByText('Tag Label')).toBeInTheDocument()
  })

  it('renders close button when closable', () => {
    render(<Tag closable>Closable</Tag>)
    expect(screen.getByRole('button', { name: /remove tag/i })).toBeInTheDocument()
  })

  it('calls onClose when close button clicked', () => {
    const handleClose = vi.fn()
    render(
      <Tag closable onClose={handleClose}>
        Closable
      </Tag>,
    )
    fireEvent.click(screen.getByRole('button', { name: /remove tag/i }))
    expect(handleClose).toHaveBeenCalledTimes(1)
  })
})
