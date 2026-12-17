import type { MeasurementsGateway } from '../gateways/MeasurementsGateway';
import type { Measurements } from '../../domain/entities/Measurements';

export class SaveMeasurements {
    constructor(
        private readonly measurements: MeasurementsGateway
    ) { }

    async execute(userId: string, values: Measurements) {
        return this.measurements.save(userId, values);
    }
}