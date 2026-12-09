import { render, screen } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { kedata } from './factory.tsx'

const ComponentUnderTest = () => (
  <kedata.div
    id="parent"
    data-part="parent"
    data-testid="parent"
    class="parent"
    style={{ background: 'red' }}
    asChild={(props) => (
      <kedata.span
        {...props({ id: 'child', class: 'child', style: { color: 'blue' } })}
        data-part="child"
        data-testid="child"
      >
        Child
      </kedata.span>
    )}
  >
    Parent
  </kedata.div>
)

describe('Kedata UI Factory', () => {
  it('should render only the child', () => {
    render(() => <ComponentUnderTest />)
    expect(screen.getByText('Child')).toBeVisible()
  })

  it('should merge styles', () => {
    render(() => <ComponentUnderTest />)
    expect(screen.getByText('Child')).toHaveStyle({ color: 'rgb(0, 0, 255)', backgroundColor: 'rgb(255, 0, 0)' })
  })

  it('should merge classes', () => {
    render(() => <ComponentUnderTest />)
    expect(screen.getByText('Child')).toHaveClass('child parent')
  })

  it('should merge events', async () => {
    const onClickParent = vi.fn()
    const onClickChild = vi.fn()
    render(() => (
      <kedata.div
        data-testid="parent"
        onClick={onClickParent}
        asChild={(props) => <kedata.span {...props({ onClick: onClickChild })} data-testid="child" />}
      >
        Parent
      </kedata.div>
    ))
    await user.click(screen.getByTestId('child'))
    expect(onClickParent).toHaveBeenCalled()
    expect(onClickChild).toHaveBeenCalled()
  })

  it('should stop propagate asChild', async () => {
    render(() => (
      <kedata.div
        data-testid="parent"
        asChild={(props) => (
          <kedata.span {...props()}>
            <kedata.span>Child</kedata.span>
          </kedata.span>
        )}
      >
        Parent
      </kedata.div>
    ))
    expect(screen.getByText('Child')).not.toHaveAttribute('data-testid', 'parent')
  })
})
