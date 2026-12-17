
import type { ConsentGateway } from '../../application/ports/ConsentGateway';
import type { Consent } from '../../domain/entities';

import { supabase } from '../SupabaseClient';

export class HttpConsentGateway implements ConsentGateway {

    private readonly baseUrl = import.meta.env.VITE_API_URL;

    private async getHeaders(): Promise<HeadersInit> {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!data.session) {
            throw new Error('Usuário não autenticado.');
        }

        return {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${data.session.access_token}`,
        };
    }

    async get(userId: string): Promise<Consent | null> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/consent`,
            {
                method: 'GET',
                headers: await this.getHeaders(),
            }
        );

        if (!response.ok) {
            throw new Error('Não foi possível recuperar o consentimento.');
        }

        return response.json();
    }

    async save(
        userId: string,
        consent: Consent
    ): Promise<Consent> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/consent`,
            {
                method: 'PUT',
                headers: await this.getHeaders(),
                body: JSON.stringify({
                    version: consent.version,
                    terms: Boolean(consent.termsAcceptedAt),
                    cookies: Boolean(consent.cookiesAcceptedAt),
                }),
            }
        );

        if (!response.ok) {
            throw new Error('Não foi possível registrar o consentimento.');
        }

        return response.json();
    }
}
