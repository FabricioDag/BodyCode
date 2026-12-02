import type { AuthGateway, RegisterAnonymousInput } from '../../ports/AuthGateway';
import type { User } from '../../../domain/entities';
import { assertNoErrors } from '../../../domain/errors/DomainError';
import { validateAnonymousRegistration } from '../../../domain/validation/validators';

export class RegisterAnonymousUser {
  constructor(private readonly auth: AuthGateway) {}

  async execute(input: RegisterAnonymousInput): Promise<User> {
    assertNoErrors(validateAnonymousRegistration(input));
    return this.auth.registerAnonymous(input);
  }
}
