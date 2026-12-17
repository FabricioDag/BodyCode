
import type { MeasurementsGateway } from '../../application/ports/MeasurementsGateway';

import type {
    MeasurementRecord,
    Measurements
} from '../../domain/entities';

import { supabase } from '../SupabaseClient';

export class HttpMeasurementsGateway implements MeasurementsGateway {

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

    async get(userId: string): Promise<MeasurementRecord | null> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/measurements`,
            {
                method: 'GET',
                headers: await this.getHeaders(),
            }
        );

        if (!response.ok) {
            throw new Error('Não foi possível recuperar as medidas.');
        }

        return response.json();
    }

    async save(
        userId: string,
        values: Measurements
    ): Promise<MeasurementRecord> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/measurements`,
            {
                method: 'PUT',
                headers: await this.getHeaders(),
                body: JSON.stringify(values),
            }
        );

        if (!response.ok) {
            throw new Error('Não foi possível salvar as medidas.');
        }

        return response.json();
    }

    async delete(userId: string): Promise<void> {
        void userId;

        const response = await fetch(
            `${this.baseUrl}/measurements`,
            {
                method: 'DELETE',
                headers: await this.getHeaders(),
            }
        );

        if (!response.ok) {
            throw new Error(
                'Não foi possível excluir as medidas.'
            );
        }
    }
}
