import type { ConsentGateway } from '../gateways/ConsentGateway';
import type { Consent } from '../../domain/entities/Consent';

export class GetConsent {
    constructor(
        private readonly consent: ConsentGateway
    ) { }

    async execute(userId: string): Promise<Consent | null> {
        return this.consent.get(userId);
    }
}