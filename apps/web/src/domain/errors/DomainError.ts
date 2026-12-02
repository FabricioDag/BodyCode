export type FieldErrors = Record<string, string>;

export type DomainErrorCode =
  | 'VALIDATION'
  | 'EMAIL_IN_USE'
  | 'NICKNAME_IN_USE'
  | 'INVALID_CREDENTIALS'
  | 'CONSENT_REQUIRED'
  | 'NOT_AUTHENTICATED';

export class DomainError extends Error {
  constructor(
    public readonly code: DomainErrorCode,
    message: string,
    public readonly fields: FieldErrors = {},
  ) {
    super(message);
    this.name = 'DomainError';
  }
}

export function assertNoErrors(errors: FieldErrors, message = 'Verifique os campos informados.'): void {
  if (Object.keys(errors).length > 0) throw new DomainError('VALIDATION', message, errors);
}
