import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EvidenceCard from './EvidenceCard.jsx';

describe('EvidenceCard', () => {
  const item = {
    id: 'evidence_1',
    title: 'Service door access log',
    type: 'access_log',
    sourceLabel: 'Electronic access log',
    summary: 'A badge opened the door at 8:19 PM.'
  };

  it('shows the clue and selects it when clicked', () => {
    const onSelect = vi.fn();
    render(<EvidenceCard item={item} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole('button', { name: /service door access log/i }));

    expect(screen.getByText(/Electronic access log/)).toBeTruthy();
    expect(onSelect).toHaveBeenCalledWith(item);
  });
});
