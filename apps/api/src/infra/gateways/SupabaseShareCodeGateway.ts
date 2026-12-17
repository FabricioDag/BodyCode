
import { randomInt } from 'node:crypto';

import type { ShareCodeGateway } from '../../application/gateways/ShareCodeGateway';
import type { ShareCode } from '../../domain/entities/ShareCode';

import { supabase } from '../SupabaseClient';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

interface ShareCodeRow {
    code: string;
    created_at: string;
}

export class SupabaseShareCodeGateway implements ShareCodeGateway {

    private generateCode(): string {
        const chunks = Array.from({ length: 6 }, () =>
            Array.from({ length: 4 }, () =>
                ALPHABET.charAt(randomInt(ALPHABET.length))
            ).join('')
        );

        return `BC-${chunks.join('-')}`;
    }

    private mapRecord(row: ShareCodeRow): ShareCode {
        return {
            code: row.code,
            generatedAt: row.created_at,
        };
    }

    async get(userId: string): Promise<ShareCode | null> {
        const { data, error } = await supabase
            .from('share_codes')
            .select('code, created_at')
            .eq('user_id', userId)
            .not('authorized_at', 'is', null)
            .is('revoked_at', null)
            .maybeSingle();

        if (error) throw error;

        return data ? this.mapRecord(data) : null;
    }

    async generate(userId: string): Promise<ShareCode> {
        const now = new Date().toISOString();

        const { data, error } = await supabase
            .from('share_codes')
            .upsert(
                {
                    user_id: userId,
                    code: this.generateCode(),
                    created_at: now,
                    authorized_at: now,
                    revoked_at: null,
                },
                {
                    onConflict: 'user_id',
                }
            )
            .select('code, created_at')
            .single();

        if (error) throw error;

        return this.mapRecord(data);
    }

    async revoke(userId: string): Promise<void> {
        const { error } = await supabase
            .from('share_codes')
            .update({
                revoked_at: new Date().toISOString(),
                authorized_at: null,
            })
            .eq('user_id', userId)
            .is('revoked_at', null);

        if (error) throw error;
    }

    async findUserByCode(code: string): Promise<string | null> {
        const { data, error } = await supabase
            .from('share_codes')
            .select('user_id')
            .eq('code', code.trim().toUpperCase())
            .not('authorized_at', 'is', null)
            .is('revoked_at', null)
            .maybeSingle();

        if (error) throw error;

        return data?.user_id ?? null;
    }
}
