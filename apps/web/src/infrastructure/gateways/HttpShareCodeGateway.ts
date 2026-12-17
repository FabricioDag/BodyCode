import type { ShareCodeGateway } from '../../application/ports/ShareCodeGateway';
import type { ShareCode } from '../../domain/entities';

import { supabase } from '../SupabaseClient';

export class HttpShareCodeGateway implements ShareCodeGateway {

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

    async get(): Promise<ShareCode | null> {
        const response = await fetch(`${this.baseUrl}/share-code`, {
            method: 'GET',
            headers: await this.getHeaders(),
        });

        if (!response.ok) {
            throw new Error('Não foi possível recuperar o código.');
        }

        return response.json();
    }

    async generate(
        userId: string,
        authorized: boolean
    ): Promise<ShareCode> {
        void userId;

        const response = await fetch(`${this.baseUrl}/share-code`, {
            method: 'POST',
            headers: await this.getHeaders(),
            body: JSON.stringify({ authorized }),
        });

        if (!response.ok) {
            throw new Error('Não foi possível gerar o código.');
        }

        return response.json();
    }

    async revoke(userId: string): Promise<void> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/share-code`,
            {
                method: 'DELETE',
                headers: await this.getHeaders(),
            }
        );

        if (!response.ok) {
            throw new Error(
                'Não foi possível revogar o compartilhamento.'
            );
        }
    }
}