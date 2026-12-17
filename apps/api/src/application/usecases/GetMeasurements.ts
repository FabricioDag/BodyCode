import type { MeasurementsGateway } from '../gateways/MeasurementsGateway';

export class GetMeasurements {
    constructor(
        private readonly measurements: MeasurementsGateway
    ) { }

    async execute(userId: string) {
        return this.measurements.get(userId);
    }
}   