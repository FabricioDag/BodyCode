import type { Request, Response } from 'express';
import type { GetConsent } from '../../application/usecases/GetConsent';

export class ConsentController {
    constructor(
        private readonly getConsent: GetConsent
    ) { }

    get = async (_req: Request, res: Response): Promise<void> => {
        try {
            const userId = res.locals.userId;

            const consent = await this.getConsent.execute(userId);

            res.status(200).json(consent);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to retrieve consent.'
            });
        }
    };
}