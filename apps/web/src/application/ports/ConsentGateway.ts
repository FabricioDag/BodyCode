import type { Consent } from '../../domain/entities';

export interface ConsentGateway {
  get(userId: string): Promise<Consent | null>;
  save(userId: string, consent: Consent): Promise<Consent>;
}
