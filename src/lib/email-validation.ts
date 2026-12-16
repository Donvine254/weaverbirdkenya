const EMAIL_PATTERN =
  /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i;

export function isValidEmail(email: string): boolean {
  const normalizedEmail = email.trim();
  const [localPart, domain, ...extraParts] = normalizedEmail.split("@");

  if (!localPart || !domain || extraParts.length > 0) {
    return false;
  }

  return (
    localPart.length <= 64 &&
    domain.length <= 253 &&
    normalizedEmail.length <= 254 &&
    EMAIL_PATTERN.test(normalizedEmail)
  );
}
