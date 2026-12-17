
import type { Request, Response } from 'express';
import type { GetConsent } from '../../application/usecases/GetConsent';
import type { AcceptConsent } from '../../application/usecases/AcceptConsent';

export class ConsentController {
    constructor(
        private readonly getConsent: GetConsent,
        private readonly acceptConsent: AcceptConsent
    ) { }

    get = async (_req: Request, res: Response): Promise<void> => {
        try {
            const consent = await this.getConsent.execute(
                res.locals.userId
            );

            res.status(200).json(consent);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to retrieve consent.'
            });
        }
    };

    save = async (req: Request, res: Response): Promise<void> => {
        try {
            const { version, terms, cookies } = req.body ?? {};

            if (
                typeof version !== 'string' ||
                !version.trim() ||
                terms !== true ||
                cookies !== true
            ) {
                res.status(400).json({
                    message: 'Invalid consent.'
                });
                return;
            }

            const consent = await this.acceptConsent.execute(
                res.locals.userId,
                version
            );

            res.status(200).json(consent);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to save consent.'
            });
        }
    };
}
