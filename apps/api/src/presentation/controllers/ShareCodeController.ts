
import type { Request, Response } from 'express';

import type { GetShareCode } from '../../application/usecases/GetShareCode';
import type { GenerateShareCode } from '../../application/usecases/GenerateShareCode';
import type { GetSharedMeasurements } from '../../application/usecases/GetSharedMeasurements';
import { RevokeShareCode } from '../../application/usecases/RevokeShareCode';

export class ShareCodeController {
    constructor(
        private readonly getShareCode: GetShareCode,
        private readonly generateShareCode: GenerateShareCode,
        private readonly getSharedMeasurements: GetSharedMeasurements,
        private readonly revokeShareCode: RevokeShareCode
    ) { }

    get = async (_req: Request, res: Response): Promise<void> => {
        try {
            const result = await this.getShareCode.execute(
                res.locals.userId
            );

            res.set('Cache-Control', 'no-store');
            res.status(200).json(result);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to retrieve share code.'
            });
        }
    };

    generate = async (req: Request, res: Response): Promise<void> => {
        try {
            const result = await this.generateShareCode.execute(
                res.locals.userId,
                req.body?.authorized
            );

            res.set('Cache-Control', 'no-store');
            res.status(201).json(result);

        } catch (error) {
            if (
                error instanceof Error &&
                [
                    'SHARING_NOT_AUTHORIZED',
                    'MEASUREMENTS_REQUIRED'
                ].includes(error.message)
            ) {
                res.status(400).json({
                    message: error.message
                });
                return;
            }

            console.error('Failed to generate share code.');

            res.status(500).json({
                message: 'Failed to generate share code.'
            });
        }
    };

    getMeasurements = async (
        req: Request,
        res: Response
    ): Promise<void> => {
        try {
            const code = req.body?.code;

            if (
                typeof code !== 'string' ||
                !/^BC(?:-[A-HJ-NP-Z2-9]{4}){6}$/.test(
                    code.trim().toUpperCase()
                )
            ) {
                res.status(400).json({
                    message: 'Invalid share code.'
                });
                return;
            }

            const result = await this.getSharedMeasurements.execute(code);

            if (!result) {
                res.status(404).json({
                    message: 'Shared measurements not found.'
                });
                return;
            }

            res.set('Cache-Control', 'no-store');
            res.status(200).json(result);

        } catch {
            res.status(500).json({
                message: 'Failed to retrieve shared measurements.'
            });
        }
    };

    revoke = async (
        _req: Request,
        res: Response
    ): Promise<void> => {
        try {
            await this.revokeShareCode.execute(
                res.locals.userId
            );

            res.status(204).send();

        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to revoke share code.'
            });
        }
    };
}
