
import type { ConsentGateway } from '../../application/gateways/ConsentGateway';
import type { Consent } from '../../domain/entities/Consent';

import { supabase } from '../SupabaseClient';

interface ConsentRow {
  version: string;
  terms_accepted_at: string;
  cookies_accepted_at: string;
}

export class SupabaseConsentGateway implements ConsentGateway {

  private mapRecord(row: ConsentRow): Consent {
    return {
      version: row.version,
      termsAcceptedAt: row.terms_accepted_at,
      cookiesAcceptedAt: row.cookies_accepted_at,
    };
  }

  async get(userId: string): Promise<Consent | null> {
    const { data, error } = await supabase
      .from('consents')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) throw error;

    if (!data) return null;

    return this.mapRecord(data);
  }

  async save(
    userId: string,
    consent: Consent
  ): Promise<Consent> {
    const { data, error } = await supabase
      .from('consents')
      .upsert(
        {
          user_id: userId,
          version: consent.version,
          terms_accepted_at: consent.termsAcceptedAt,
          cookies_accepted_at: consent.cookiesAcceptedAt,
        },
        {
          onConflict: 'user_id',
        }
      )
      .select()
      .single();

    if (error) throw error;

    return this.mapRecord(data);
  }
}
