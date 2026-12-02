import type { FieldErrors } from '../errors/DomainError';
import { MEASUREMENT_FIELDS, MEASUREMENT_LIMITS, type Measurements } from '../entities/Measurements';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 8;

export const isValidEmail = (email: string) => EMAIL_RE.test(email.trim());

export function validatePassword(password: string): string | undefined {
  if (password.length < MIN_PASSWORD_LENGTH) return `A senha precisa ter ao menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  return undefined;
}

export function validateIdentifiedRegistration(i: {
  firstName: string;
  email: string;
  password: string;
}): FieldErrors {
  const errors: FieldErrors = {};
  if (!i.firstName.trim()) errors.firstName = 'Informe seu nome.';
  if (!isValidEmail(i.email)) errors.email = 'Informe um e-mail válido.';
  const pw = validatePassword(i.password);
  if (pw) errors.password = pw;
  return errors;
}

export function validateAnonymousRegistration(i: { nickname: string; password: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (!i.nickname.trim()) errors.nickname = 'Gere um apelido para continuar.';
  const pw = validatePassword(i.password);
  if (pw) errors.password = pw;
  return errors;
}

export function validateLogin(i: { identifier: string; password: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (!i.identifier.trim()) errors.identifier = 'Informe seu e-mail ou apelido.';
  if (!i.password) errors.password = 'Informe sua senha.';
  return errors;
}

export function validateMeasurements(values: Measurements): FieldErrors {
  const errors: FieldErrors = {};
  let filled = 0;
  for (const field of MEASUREMENT_FIELDS) {
    const v = values[field];
    if (v === undefined) continue;
    filled++;
    const { min, max } = MEASUREMENT_LIMITS[field];
    if (!Number.isFinite(v) || v < min || v > max) errors[field] = `Use um valor entre ${min} e ${max}.`;
  }
  if (filled === 0) errors._form = 'Preencha ao menos uma medida.';
  return errors;
}
