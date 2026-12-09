import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogBody, DialogFooter } from '../index'
import { Button } from '../../button'

const meta: Meta = {
  title: 'Overlay/Dialog',
  component: Dialog,
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Dialog</Button>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader showCloseButton onClose={() => setOpen(false)}>
              Dialog Title
            </DialogHeader>
            <DialogBody>Dialog body content goes here.</DialogBody>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </>
    )
  },
}
