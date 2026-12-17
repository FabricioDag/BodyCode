
import type {
    MeasurementsGateway
} from '../../application/gateways/MeasurementsGateway';

import type {
    MeasurementRecord,
    Measurements
} from '../../domain/entities/Measurements';

import { supabase } from '../SupabaseClient';

interface MeasurementRow {
    bust: number | null;
    chest: number | null;
    waist: number | null;
    hip: number | null;
    thigh: number | null;
    shoe_size: number | null;
    updated_at: string;
}

export class SupabaseMeasurementsGateway
    implements MeasurementsGateway {

    private mapRecord(row: MeasurementRow): MeasurementRecord {
        return {
            values: {
                bust: row.bust ?? undefined,
                chest: row.chest ?? undefined,
                waist: row.waist ?? undefined,
                hip: row.hip ?? undefined,
                thigh: row.thigh ?? undefined,
                shoeSize: row.shoe_size ?? undefined,
            },
            updatedAt: row.updated_at,
        };
    }

    async get(userId: string): Promise<MeasurementRecord | null> {
        const { data, error } = await supabase
            .from('measurements')
            .select('*')
            .eq('user_id', userId)
            .maybeSingle();

        if (error) throw error;

        if (!data) return null;

        return this.mapRecord(data);
    }

    async save(
        userId: string,
        values: Measurements
    ): Promise<MeasurementRecord> {
        const { data, error } = await supabase
            .from('measurements')
            .upsert(
                {
                    user_id: userId,
                    bust: values.bust ?? null,
                    chest: values.chest ?? null,
                    waist: values.waist ?? null,
                    hip: values.hip ?? null,
                    thigh: values.thigh ?? null,
                    shoe_size: values.shoeSize ?? null,
                    updated_at: new Date().toISOString(),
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

    async delete(userId: string): Promise<void> {
        const { error } = await supabase
            .from('measurements')
            .delete()
            .eq('user_id', userId);

        if (error) throw error;
    }
}
