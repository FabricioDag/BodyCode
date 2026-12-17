import type { ConsentGateway } from '../gateways/ConsentGateway';
import type { Consent } from '../../domain/entities/Consent';

export class AcceptConsent {
    constructor(
        private readonly consent: ConsentGateway
    ) { }

    async execute(userId: string, version: string): Promise<Consent> {
        const now = new Date().toISOString();

        return this.consent.save(userId, {
            version,
            termsAcceptedAt: now,
            cookiesAcceptedAt: now,
        });
    }
}