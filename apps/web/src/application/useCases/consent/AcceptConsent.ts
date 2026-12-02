import type { ConsentGateway } from '../../ports/ConsentGateway';
import { CONSENT_VERSION, type Consent } from '../../../domain/entities';
import { DomainError } from '../../../domain/errors/DomainError';

export class AcceptConsent {
  constructor(private readonly consent: ConsentGateway) {}

  async execute(userId: string, input: { terms: boolean; cookies: boolean }): Promise<Consent> {
    if (!input.terms || !input.cookies) {
      throw new DomainError('CONSENT_REQUIRED', 'É preciso aceitar os termos de LGPD e os cookies para continuar.');
    }
    const now = new Date().toISOString();
    return this.consent.save(userId, { version: CONSENT_VERSION, termsAcceptedAt: now, cookiesAcceptedAt: now });
  }
}
