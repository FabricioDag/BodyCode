import type { AuthGateway } from '../../ports/AuthGateway';
import type { User } from '../../../domain/entities';

export class GetCurrentUser {
  constructor(private readonly auth: AuthGateway) {}
  execute(): Promise<User | null> {
    return this.auth.getCurrentUser();
  }
}
