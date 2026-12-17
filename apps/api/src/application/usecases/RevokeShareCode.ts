import type { ShareCodeGateway } from '../gateways/ShareCodeGateway';

export class RevokeShareCode {
    constructor(
        private readonly shareCode: ShareCodeGateway
    ) { }

    async execute(userId: string): Promise<void> {
        await this.shareCode.revoke(userId);
    }
}