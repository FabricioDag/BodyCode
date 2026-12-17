import type { User as SupabaseUser } from '@supabase/supabase-js';

import type {
    AuthGateway,
    RegisterIdentifiedInput,
    RegisterAnonymousInput,
} from '../../application/ports/AuthGateway';

import type { User } from '../../domain/entities';
import { supabase } from '../SupabaseClient';

export class SupabaseAuthGateway implements AuthGateway {

    private mapUser(user: SupabaseUser): User {
        if (!user.email) {
            throw new Error('Usuário sem e-mail associado.');
        }

        return {
            id: user.id,
            accountType: 'identified',
            createdAt: user.created_at,
            firstName: user.user_metadata.firstName ?? '',
            lastName: user.user_metadata.lastName ?? undefined,
            email: user.email,
        };
    }

    async registerIdentified(
        input: RegisterIdentifiedInput
    ): Promise<User> {
        const { data, error } = await supabase.auth.signUp({
            email: input.email,
            password: input.password,
            options: {
                data: {
                    firstName: input.firstName,
                    lastName: input.lastName,
                },
            },
        });

        if (error) throw error;

        if (!data.user || !data.session) {
            throw new Error(
                'Confirme seu e-mail antes de realizar o login.'
            );
        }

        return this.mapUser(data.user);
    }

    async login(
        identifier: string,
        password: string
    ): Promise<User> {
        const { data, error } =
            await supabase.auth.signInWithPassword({
                email: identifier.trim(),
                password,
            });

        if (error) throw error;

        return this.mapUser(data.user);
    }

    async getCurrentUser(): Promise<User | null> {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!data.session) return null;

        return this.mapUser(data.session.user);
    }

    async logout(): Promise<void> {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;
    }

    async registerAnonymous(
        _input: RegisterAnonymousInput
    ): Promise<User> {
        throw new Error('Cadastro anônimo indisponível.');
    }

    async generateNickname(): Promise<string> {
        throw new Error('Geração de apelidos indisponível.');
    }
}
