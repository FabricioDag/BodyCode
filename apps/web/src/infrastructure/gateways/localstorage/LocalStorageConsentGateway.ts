import type { ConsentGateway } from '../../../application/ports/ConsentGateway';
import type { Consent } from '../../../domain/entities';
import { LocalStorageStore, simulateLatency } from '../../storage/LocalStorageStore';

export class LocalStorageConsentGateway implements ConsentGateway {
  constructor(private readonly store: LocalStorageStore) { }

  private key = (userId: string) => `bodycode:consent:${userId}`;

  async get(userId: string): Promise<Consent | null> {
    await simulateLatency(80);
    return this.store.read<Consent | null>(this.key(userId), null);
  }

  async save(userId: string, consent: Consent): Promise<Consent> {
    await simulateLatency(150);
    this.store.write(this.key(userId), consent);
    return consent;
  }
}
