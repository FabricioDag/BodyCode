import type { ConsentGateway } from '../../ports/ConsentGateway';
import type { Consent } from '../../../domain/entities';

export class GetConsent {
  constructor(private readonly consent: ConsentGateway) {}
  execute(userId: string): Promise<Consent | null> {
    return this.consent.get(userId);
  }
}
