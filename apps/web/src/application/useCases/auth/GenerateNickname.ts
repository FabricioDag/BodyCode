import type { AuthGateway } from '../../ports/AuthGateway';

export class GenerateNickname {
  constructor(private readonly auth: AuthGateway) {}
  execute(): Promise<string> {
    return this.auth.generateNickname();
  }
}
