import type { MeasurementsGateway } from '../../ports/MeasurementsGateway';

export class DeleteMeasurements {
    constructor(
        private readonly measurements: MeasurementsGateway
    ) { }

    async execute(userId: string): Promise<void> {
        await this.measurements.delete(userId);
    }
}