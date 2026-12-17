import type { ShareCodeGateway } from '../../ports/ShareCodeGateway';

export class RevokeShareCode {
    constructor(
        private readonly shareCode: ShareCodeGateway
    ) { }

    async execute(userId: string): Promise<void> {
        await this.shareCode.revoke(userId);
    }
}