import type { AccountGateway } from '../../application/ports/AccountGateway';

import { supabase } from '../SupabaseClient';

export class HttpAccountGateway implements AccountGateway {

    private readonly baseUrl = import.meta.env.VITE_API_URL;

    async delete(): Promise<void> {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!data.session) {
            throw new Error('Usuário não autenticado.');
        }

        const response = await fetch(
            `${this.baseUrl}/account`,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${data.session.access_token}`,
                },
            }
        );

        if (!response.ok) {
            throw new Error('Não foi possível excluir a conta.');
        }
    }
}