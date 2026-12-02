import type { AuthGateway, RegisterIdentifiedInput } from '../../ports/AuthGateway';
import type { User } from '../../../domain/entities';
import { assertNoErrors } from '../../../domain/errors/DomainError';
import { validateIdentifiedRegistration } from '../../../domain/validation/validators';

export class RegisterIdentifiedUser {
  constructor(private readonly auth: AuthGateway) {}

  async execute(input: RegisterIdentifiedInput): Promise<User> {
    assertNoErrors(validateIdentifiedRegistration(input));
    return this.auth.registerIdentified({
      ...input,
      firstName: input.firstName.trim(),
      lastName: input.lastName?.trim() || undefined,
      email: input.email.trim(),
    });
  }
}
