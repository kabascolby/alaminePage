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