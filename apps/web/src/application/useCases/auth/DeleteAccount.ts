import type { AccountGateway } from '../../ports/AccountGateway';

export class DeleteAccount {
    constructor(
        private readonly account: AccountGateway
    ) { }

    async execute(): Promise<void> {
        await this.account.delete();
    }
}