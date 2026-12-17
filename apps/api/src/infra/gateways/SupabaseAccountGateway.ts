import type { AccountGateway } from '../../application/gateways/AccountGateway';

import { supabase } from '../SupabaseClient';

export class SupabaseAccountGateway implements AccountGateway {

    async delete(userId: string): Promise<void> {
        const { error } = await supabase.auth.admin.deleteUser(
            userId,
            false
        );

        if (error) throw error;
    }
}