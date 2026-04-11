import { describe, it, expect } from 'vitest';
import { validateEmail, validateMessage, validateName, validatePhone } from '../utils/validation';

describe('validation utils', () => {
  it('validates names', () => {
    expect(validateName('Al')).toBe(true);
    expect(validateName(' A ')).toBe(false);
  });

  it('validates emails', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('bad-email')).toBe(false);
  });

  it('validates phones when provided', () => {
    expect(validatePhone('')).toBe(true);
    expect(validatePhone('+224 622 555 123')).toBe(true);
    expect(validatePhone('abc123')).toBe(false);
  });

  it('validates message length', () => {
    expect(validateMessage('hello world')).toBe(true);
    expect(validateMessage('short')).toBe(false);
  });
});