import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Footer } from '../Footer';
import * as supabaseLib from '../../lib/supabase';

vi.mock('../../lib/supabase', () => ({
  subscribeNewsletter: vi.fn(),
}));

describe('Footer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderFooter = () =>
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

  it('renders brand tagline, social links, and contact details', () => {
    renderFooter();

    expect(
      screen.getByText(/Enterprise Core Modernization, Cloud Operations & Digital Intelligence/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Official social media profiles/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /LinkedIn/i })).toBeInTheDocument();
    expect(screen.getByText('+91 9892646003')).toBeInTheDocument();
  });

  it('shows validation error when submitting an invalid newsletter email', async () => {
    const user = userEvent.setup();
    renderFooter();

    const input = screen.getByLabelText(/Email address/i);
    await user.type(input, 'invalid-email');
    await user.click(screen.getByRole('button', { name: /Subscribe/i }));

    expect(screen.getByRole('status')).toHaveTextContent(/valid email address/i);
    expect(supabaseLib.subscribeNewsletter).not.toHaveBeenCalled();
  });

  it('submits valid newsletter email and shows success feedback', async () => {
    const user = userEvent.setup();
    vi.mocked(supabaseLib.subscribeNewsletter).mockResolvedValueOnce({
      success: true,
    });

    renderFooter();

    const input = screen.getByLabelText(/Email address/i) as HTMLInputElement;
    await user.type(input, 'USER@Company.COM');
    await user.click(screen.getByRole('button', { name: /Subscribe/i }));

    await waitFor(() => {
      expect(supabaseLib.subscribeNewsletter).toHaveBeenCalledWith(
        'user@company.com',
        'WEBSITE_FOOTER'
      );
    });

    expect(screen.getByRole('status')).toHaveTextContent(
      /Subscribed\. Thank you for joining KNOOVIQ Insights\./i
    );
    expect(input.value).toBe('');
  });

  it('shows error message when subscribeNewsletter returns failure', async () => {
    const user = userEvent.setup();
    vi.mocked(supabaseLib.subscribeNewsletter).mockResolvedValueOnce({
      success: false,
      error: 'Rate limit exceeded. Please try again shortly.',
    });

    renderFooter();

    await user.type(screen.getByLabelText(/Email address/i), 'test@company.com');
    await user.click(screen.getByRole('button', { name: /Subscribe/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        'Rate limit exceeded. Please try again shortly.'
      );
    });
  });

  it('prevents duplicate submissions while request is in-flight', async () => {
    const user = userEvent.setup();
    let resolveRequest!: (val: { success: boolean }) => void;
    vi.mocked(supabaseLib.subscribeNewsletter).mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        })
    );

    renderFooter();

    await user.type(screen.getByLabelText(/Email address/i), 'test@company.com');
    const button = screen.getByRole('button', { name: /Subscribe/i });

    await user.click(button);
    expect(button).toBeDisabled();
    await user.click(button);

    expect(supabaseLib.subscribeNewsletter).toHaveBeenCalledTimes(1);
    resolveRequest({ success: true });

    await waitFor(() => {
      expect(button).not.toBeDisabled();
    });
  });
});
