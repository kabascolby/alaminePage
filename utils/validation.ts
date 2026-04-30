export const validateEmail = (email: string) => {
  const normalized = String(email).trim().toLowerCase();
  const atIndex = normalized.indexOf('@');

  if (atIndex <= 0 || atIndex !== normalized.lastIndexOf('@')) {
    return false;
  }

  const localPart = normalized.slice(0, atIndex);
  const domainPart = normalized.slice(atIndex + 1);

  return (
    localPart.length > 0 &&
    domainPart.length >= 3 &&
    !normalized.includes(' ') &&
    domainPart.includes('.') &&
    !domainPart.startsWith('.') &&
    !domainPart.endsWith('.')
  );
};

export const validatePhone = (phone: string) => {
  const trimmed = String(phone).trim();

  if (!trimmed) {
    return true;
  }

  const digitsOnly = [...trimmed].filter((character) => character >= '0' && character <= '9').join('');

  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return false;
  }

  return [...trimmed].every((character) => {
    return (character >= '0' && character <= '9') || ['+', '-', ' ', '(', ')', '.'].includes(character);
  });
};

export const validateName = (name: string) => String(name).trim().length >= 2;

export const validateMessage = (message: string) => String(message).trim().length >= 10;

export const CONTACT_LIMITS = {
  nameMax: 200,
  emailMax: 200,
  phoneMax: 50,
  subjectMax: 200,
  messageMax: 1900,
  langMax: 10,
} as const;

export type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  lang: 'en' | 'fr';
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
};

const normalizeString = (value: unknown, maxLength: number) => {
  return String(value ?? '').trim().slice(0, maxLength);
};

export const normalizeContactPayload = (raw: unknown): ContactPayload => {
  const record = isRecord(raw) ? raw : {};

  const rawLang = normalizeString(record.lang, CONTACT_LIMITS.langMax).toLowerCase();
  const lang: 'en' | 'fr' = rawLang === 'fr' ? 'fr' : 'en';

  return {
    name: normalizeString(record.name, CONTACT_LIMITS.nameMax),
    email: normalizeString(record.email, CONTACT_LIMITS.emailMax).toLowerCase(),
    phone: normalizeString(record.phone, CONTACT_LIMITS.phoneMax),
    subject: normalizeString(record.subject, CONTACT_LIMITS.subjectMax),
    message: normalizeString(record.message, CONTACT_LIMITS.messageMax),
    lang,
  };
};

export const validateContactPayload = (payload: ContactPayload): string | null => {
  if (!validateName(payload.name)) return 'Invalid name.';
  if (!validateEmail(payload.email)) return 'Invalid email.';
  if (!payload.subject.trim()) return 'Subject is required.';
  if (!validateMessage(payload.message)) return 'Invalid message.';
  if (!validatePhone(payload.phone)) return 'Invalid phone.';
  if (payload.lang !== 'en' && payload.lang !== 'fr') return 'Invalid language.';

  return null;
};