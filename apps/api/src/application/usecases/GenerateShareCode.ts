import type { ShareCodeGateway } from '../gateways/ShareCodeGateway';
import type { ConsentGateway } from '../gateways/ConsentGateway';
import type { MeasurementsGateway } from '../gateways/MeasurementsGateway';
import type { ShareCode } from '../../domain/entities/ShareCode';

export class GenerateShareCode {
    constructor(
        private readonly shareCode: ShareCodeGateway,
        private readonly consent: ConsentGateway,
        private readonly measurements: MeasurementsGateway
    ) { }

    async execute(
        userId: string,
        authorized: boolean
    ): Promise<ShareCode> {
        if (authorized !== true) {
            throw new Error('SHARING_NOT_AUTHORIZED');
        }

        if (!(await this.consent.get(userId))) {
            throw new Error('CONSENT_REQUIRED');
        }

        const record = await this.measurements.get(userId);

        if (
            !record ||
            !Object.values(record.values).some(
                value => typeof value === 'number' && value > 0
            )
        ) {
            throw new Error('MEASUREMENTS_REQUIRED');
        }

        return this.shareCode.generate(userId);
    }
}