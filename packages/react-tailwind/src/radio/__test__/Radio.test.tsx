import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Radio } from '../Radio'

describe('Radio', () => {
  it('renders radio', () => {
    render(
      <Radio name="choice" value="a">
        Choice A
      </Radio>,
    )
    expect(screen.getByRole('radio')).toBeInTheDocument()
    expect(screen.getByText('Choice A')).toBeInTheDocument()
  })

  it('calls onChange when selected', () => {
    const handleChange = vi.fn()
    render(<Radio onChange={handleChange}>Choice</Radio>)
    fireEvent.click(screen.getByRole('radio'))
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object))
  })
})
