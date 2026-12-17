import type { Request, Response } from 'express';
import type { GetMeasurements } from '../../application/usecases/GetMeasurements';
import type { SaveMeasurements } from '../../application/usecases/SaveMeasurements';
import { DeleteMeasurements } from '../../application/usecases/DeleteMeasurements';
import {
    MEASUREMENT_FIELDS
} from '../../domain/entities/Measurements';


export class MeasurementsController {
    constructor(
        private readonly getMeasurements: GetMeasurements,
        private readonly saveMeasurements: SaveMeasurements,
        private readonly deleteMeasurements: DeleteMeasurements
    ) { }

    get = async (req: Request, res: Response): Promise<void> => {
        try {
            const userId = res.locals.userId;

            const record = await this.getMeasurements.execute(userId);

            res.status(200).json(record);
        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to retrieve measurements.'
            });
        }
    };

    save = async (req: Request, res: Response): Promise<void> => {
        try {
            const userId = res.locals.userId;
            const values = req.body;

            if (!values || typeof values !== 'object' || Array.isArray(values)) {
                res.status(400).json({
                    message: 'Invalid measurements.'
                });
                return;
            }

            const valid = Object.entries(values).every(
                ([key, value]) =>
                    MEASUREMENT_FIELDS.some(field => field === key) &&
                    typeof value === 'number' &&
                    Number.isFinite(value) &&
                    value > 0 &&
                    (key !== 'shoeSize' || Number.isInteger(value))
            );

            if (!valid) {
                res.status(400).json({
                    message: 'Invalid measurement values.'
                });
                return;
            }

            const record = await this.saveMeasurements.execute(
                userId,
                values
            );

            res.status(200).json(record);
        } catch (error) {
            console.error(error);

            if ((error as { code?: string })?.code === '23514') {
                res.status(400).json({
                    message: 'Measurements outside permitted limits.'
                });
                return;
            }

            res.status(500).json({
                message: 'Failed to save measurements.'
            });
        }
    };

    delete = async (
        _req: Request,
        res: Response
    ): Promise<void> => {
        try {
            await this.deleteMeasurements.execute(
                res.locals.userId
            );

            res.status(204).send();

        } catch (error) {
            console.error(error);

            res.status(500).json({
                message: 'Failed to delete measurements.'
            });
        }
    };
}