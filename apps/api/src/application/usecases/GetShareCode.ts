import type { ShareCodeGateway } from '../gateways/ShareCodeGateway';
import type { ShareCode } from '../../domain/entities/ShareCode';

export class GetShareCode {
    constructor(
        private readonly shareCode: ShareCodeGateway
    ) { }

    async execute(userId: string): Promise<ShareCode | null> {
        return this.shareCode.get(userId);
    }
}