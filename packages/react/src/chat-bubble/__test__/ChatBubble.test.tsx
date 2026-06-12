import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChatBubble } from '../ChatBubble';

describe('ChatBubble', () => {
  it('renders message', () => {
    render(<ChatBubble>Hello</ChatBubble>);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
