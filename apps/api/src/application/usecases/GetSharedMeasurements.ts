import type { ShareCodeGateway } from '../gateways/ShareCodeGateway';
import type { MeasurementsGateway } from '../gateways/MeasurementsGateway';
import type { MeasurementRecord } from '../../domain/entities/Measurements';

export class GetSharedMeasurements {
    constructor(
        private readonly shareCode: ShareCodeGateway,
        private readonly measurements: MeasurementsGateway
    ) { }

    async execute(code: string): Promise<MeasurementRecord | null> {
        const userId = await this.shareCode.findUserByCode(code);

        if (!userId) {
            return null;
        }

        return this.measurements.get(userId);
    }
}