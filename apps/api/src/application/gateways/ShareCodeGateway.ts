import type { ShareCode } from '../../domain/entities/ShareCode';

export interface ShareCodeGateway {
    get(userId: string): Promise<ShareCode | null>;

    generate(userId: string): Promise<ShareCode>;

    revoke(userId: string): Promise<void>;

    findUserByCode(code: string): Promise<string | null>;
}