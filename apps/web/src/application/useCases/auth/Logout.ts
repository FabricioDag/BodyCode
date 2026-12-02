import type { AuthGateway } from '../../ports/AuthGateway';

export class Logout {
  constructor(private readonly auth: AuthGateway) {}
  execute(): Promise<void> {
    return this.auth.logout();
  }
}
