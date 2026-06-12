import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from '../index';

describe('Dialog', () => {
  it('renders when open', () => {
    render(
      <Dialog open>
        <DialogContent>
          <DialogHeader>Title</DialogHeader>
          <DialogBody>Content</DialogBody>
        </DialogContent>
      </Dialog>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(
      <Dialog open={false}>
        <DialogContent>Content</DialogContent>
      </Dialog>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('calls onOpenChange when overlay clicked', () => {
    const handleOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={handleOpenChange}>
        <DialogContent>Content</DialogContent>
      </Dialog>,
    );
    fireEvent.click(document.querySelector('[data-dialog-overlay]')!);
    expect(handleOpenChange).toHaveBeenCalledWith(false);
  });
});
