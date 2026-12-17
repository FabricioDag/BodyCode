import type { Request, Response } from 'express';
import type { DeleteAccount } from '../../application/usecases/DeleteAccount';

export class AccountController {
    constructor(
        private readonly deleteAccount: DeleteAccount
    ) { }

    delete = async (
        _req: Request,
        res: Response
    ): Promise<void> => {
        try {
            await this.deleteAccount.execute(
                res.locals.userId
            );

            res.status(204).send();

        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to delete account.'
            });
        }
    };
}