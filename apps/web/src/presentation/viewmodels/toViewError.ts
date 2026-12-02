import { DomainError, type FieldErrors } from '../../domain/errors/DomainError';

export function toViewError(error: unknown): { message: string; fields: FieldErrors } {
  if (error instanceof DomainError) return { message: error.message, fields: error.fields };
  return { message: 'Algo deu errado. Tente novamente em instantes.', fields: {} };
}
