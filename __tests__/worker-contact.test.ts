import { describe, it, expect, vi, beforeEach } from 'vitest';

// Import the Cloudflare Worker module under test.
import worker from '../cloudflare-worker/worker.js';

describe('Cloudflare Worker /create-lead', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    mockFetch.mockReset();
    // Worker code uses global fetch for Notion calls.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (globalThis as any).fetch = mockFetch;
  });

  it('rejects invalid payloads with 400 and does not call Notion', async () => {
    const request = new Request('https://example.com/create-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'bad-email' }),
    });

    const response = await worker.fetch(request, {
      NOTION_API_KEY: 'test-token',
      NOTION_DATABASE_ID: 'db123',
    });

    expect(response.status).toBe(400);
    const payload = await response.json();
    expect(payload).toEqual(
      expect.objectContaining({
        error: 'Invalid request payload.',
      })
    );
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('creates a lead for a valid payload', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      text: async () => '',
    });

    const request = new Request('https://example.com/create-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Alice User',
        email: 'alice@test.com',
        phone: '',
        subject: 'IT',
        message: 'I need cloud services for my startup.',
        lang: 'en',
      }),
    });

    const response = await worker.fetch(request, {
      NOTION_API_KEY: 'test-token',
      NOTION_DATABASE_ID: 'db123',
    });

    expect(response.status).toBe(200);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    const [url, options] = mockFetch.mock.calls[0];
    expect(url).toBe('https://api.notion.com/v1/pages');
    expect(options?.method).toBe('POST');

    const notionBody = JSON.parse(String(options?.body || ''));
    expect(notionBody?.parent?.database_id).toBe('db123');
    expect(notionBody?.properties?.Email?.email).toBe('alice@test.com');
    expect(notionBody?.properties?.Name?.title?.[0]?.text?.content).toBe('Alice User');
  });
});
