import { AuthApiError } from '@supabase/supabase-js';
import { DomainError, type FieldErrors } from '../../domain/errors/DomainError';

export function toViewError(error: unknown): {
  message: string;
  fields: FieldErrors;
} {
  if (error instanceof DomainError) {
    return {
      message: error.message,
      fields: error.fields,
    };
  }

  if (error instanceof AuthApiError) {
    switch (error.code) {
      case 'invalid_credentials':
        return {
          message: 'E-mail ou senha incorretos.',
          fields: {},
        };

      case 'email_not_confirmed':
        return {
          message: 'Confirme seu e-mail antes de realizar o login.',
          fields: {},
        };

      case 'user_already_exists':
        return {
          message: 'Já existe uma conta com este e-mail.',
          fields: {},
        };

      case 'weak_password':
        return {
          message: 'A senha informada não atende aos requisitos de segurança.',
          fields: {},
        };

      case 'over_request_rate_limit':
        return {
          message: 'Muitas tentativas. Aguarde alguns instantes e tente novamente.',
          fields: {},
        };

      case 'user_banned':
        return {
          message: 'Esta conta está temporariamente indisponível.',
          fields: {},
        };
    }
  }

  return {
    message: 'Algo deu errado. Tente novamente em instantes.',
    fields: {},
  };
}