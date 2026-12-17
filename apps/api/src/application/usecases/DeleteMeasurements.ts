import type { MeasurementsGateway } from '../gateways/MeasurementsGateway';
import type { ShareCodeGateway } from '../gateways/ShareCodeGateway';

export class DeleteMeasurements {
    constructor(
        private readonly measurements: MeasurementsGateway,
        private readonly shareCode: ShareCodeGateway
    ) { }

    async execute(userId: string): Promise<void> {
        await this.shareCode.revoke(userId);

        await this.measurements.delete(userId);
    }
}