import type { AccountGateway } from '../gateways/AccountGateway';

export class DeleteAccount {
    constructor(
        private readonly account: AccountGateway
    ) { }

    async execute(userId: string): Promise<void> {
        await this.account.delete(userId);
    }
}