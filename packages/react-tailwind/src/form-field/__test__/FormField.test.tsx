import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { FormField } from '../FormField'

describe('FormField', () => {
  it('renders children and data attributes', () => {
    const { container } = render(
      <FormField invalid disabled required>
        Field
      </FormField>,
    )
    expect(container.firstChild).toHaveAttribute('data-invalid', 'true')
    expect(container.firstChild).toHaveAttribute('data-disabled', 'true')
    expect(container.firstChild).toHaveAttribute('data-required', 'true')
  })
})
