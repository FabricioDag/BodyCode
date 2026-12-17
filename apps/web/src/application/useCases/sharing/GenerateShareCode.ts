import type { ShareCodeGateway } from '../../ports/ShareCodeGateway';
import type { MeasurementsGateway } from '../../ports/MeasurementsGateway';
import type { ShareCode } from '../../../domain/entities';
import { DomainError } from '../../../domain/errors/DomainError';

export class GenerateShareCode {
  constructor(
    private readonly shareCode: ShareCodeGateway,
    private readonly measurements: MeasurementsGateway,
  ) { }

  async execute(
    userId: string,
    authorized: boolean
  ): Promise<ShareCode> {

    if (authorized !== true) {
      throw new DomainError(
        'CONSENT_REQUIRED',
        'Autorize o compartilhamento das medidas.'
      );
    }

    if (!(await this.measurements.get(userId))) {
      throw new DomainError(
        'VALIDATION',
        'Salve suas medidas antes de gerar o código.'
      );
    }

    return this.shareCode.generate(userId, authorized);
  }
}