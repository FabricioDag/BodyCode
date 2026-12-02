import type { AuthGateway } from '../../ports/AuthGateway';
import type { User } from '../../../domain/entities';
import { assertNoErrors } from '../../../domain/errors/DomainError';
import { validateLogin } from '../../../domain/validation/validators';

export class Login {
  constructor(private readonly auth: AuthGateway) {}

  async execute(input: { identifier: string; password: string }): Promise<User> {
    assertNoErrors(validateLogin(input));
    return this.auth.login(input.identifier.trim(), input.password);
  }
}
