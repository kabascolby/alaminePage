import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ContactForm } from '../components/ContactForm';
import { Language } from '../types';

describe('ContactForm Component', () => {
  // Mock fetch global
  const mockFetch = vi.fn();
  Object.defineProperty(window, 'fetch', {
    writable: true,
    value: mockFetch,
  });

  beforeEach(() => {
    mockFetch.mockReset();
  });

  it('renders correctly with English labels', () => {
    render(<ContactForm lang={Language.EN} />);
    expect(screen.getByPlaceholderText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Request My Free Consultation')).toBeInTheDocument();
  });

  it('shows validation error when submitting empty form', async () => {
    render(<ContactForm lang={Language.EN} />);
    
    const submitBtn = screen.getByText('Request My Free Consultation');
    fireEvent.click(submitBtn);

    // Should show error message
    expect(await screen.findByText(/Please enter your full name/i)).toBeInTheDocument();
  });

  it('blocks submission if honeypot is filled (Anti-Spam)', async () => {
    render(<ContactForm lang={Language.EN} />);
    
    // Fill required fields
    fireEvent.change(screen.getByPlaceholderText('John Doe'), { target: { value: 'Spam Bot' } });
    fireEvent.change(screen.getByPlaceholderText('john@example.com'), { target: { value: 'bot@spam.com' } });
    
    // Fill invisible honeypot
    const honeypot = screen.getByTestId('honeypot');
    fireEvent.change(honeypot, { target: { value: 'I am a bot' } });

    const submitBtn = screen.getByText('Request My Free Consultation');
    fireEvent.click(submitBtn);

    // Fetch should NOT be called
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('submits successfully when valid', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    render(<ContactForm lang={Language.EN} />);

    // Fill Form
    fireEvent.change(screen.getByPlaceholderText('John Doe'), { target: { value: 'Alice User' } });
    fireEvent.change(screen.getByPlaceholderText('john@example.com'), { target: { value: 'alice@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('How can we help you?'), { target: { value: 'I need cloud services for my startup.' } });
    
    // Select Subject
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'IT' } });

    // Check Captcha
    const captcha = screen.getByLabelText('I am not a robot');
    fireEvent.click(captcha);

    // Submit
    const submitBtn = screen.getByText('Request My Free Consultation');
    fireEvent.click(submitBtn);

    // Verify API Call
    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalled();
    });

    const [calledUrl, calledOptions] = mockFetch.mock.calls[0];
    expect(calledUrl).toBe('/api/contact');
    expect(calledOptions?.method).toBe('POST');
    expect(calledOptions?.headers).toEqual(
      expect.objectContaining({
        'Content-Type': 'application/json',
        Accept: 'application/json',
      })
    );

    const parsedBody = JSON.parse(String(calledOptions?.body || ''));
    expect(parsedBody).toEqual(
      expect.objectContaining({
        name: 'Alice User',
        email: 'alice@test.com',
        phone: '',
        subject: 'IT',
        message: 'I need cloud services for my startup.',
        lang: 'en',
      })
    );

    // Verify Success Message
    expect(await screen.findByText("Message Sent!")).toBeInTheDocument();
  });

  it('handles API errors gracefully', async () => {
    mockFetch.mockRejectedValueOnce(new Error("Network fail"));

    render(<ContactForm lang={Language.EN} />);

    // Fill Form quickly
    fireEvent.change(screen.getByPlaceholderText('John Doe'), { target: { value: 'Alice User' } });
    fireEvent.change(screen.getByPlaceholderText('john@example.com'), { target: { value: 'alice@test.com' } });
    fireEvent.change(screen.getByPlaceholderText('How can we help you?'), { target: { value: 'I need cloud services.' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'IT' } });
    fireEvent.click(screen.getByLabelText('I am not a robot'));

    fireEvent.click(screen.getByText('Request My Free Consultation'));

    // Verify Error Message
    expect(await screen.findByText(/We're experiencing network issues/i)).toBeInTheDocument();
  });
});
