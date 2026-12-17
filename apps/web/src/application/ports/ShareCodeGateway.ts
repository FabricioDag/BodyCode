import type { ShareCode } from '../../domain/entities';

export interface ShareCodeGateway {
  get(userId: string): Promise<ShareCode | null>;

  generate(
    userId: string,
    authorized: boolean
  ): Promise<ShareCode>;

  revoke(userId: string): Promise<void>;
}