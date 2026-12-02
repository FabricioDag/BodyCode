import type { ShareCodeGateway } from '../../ports/ShareCodeGateway';
import type { ConsentGateway } from '../../ports/ConsentGateway';
import type { MeasurementsGateway } from '../../ports/MeasurementsGateway';
import type { ShareCode } from '../../../domain/entities';
import { DomainError } from '../../../domain/errors/DomainError';

export class GenerateShareCode {
  constructor(
    private readonly shareCode: ShareCodeGateway,
    private readonly consent: ConsentGateway,
    private readonly measurements: MeasurementsGateway,
  ) {}

  async execute(userId: string): Promise<ShareCode> {
    if (!(await this.consent.get(userId))) {
      throw new DomainError('CONSENT_REQUIRED', 'Aceite os termos para gerar um código de compartilhamento.');
    }
    if (!(await this.measurements.get(userId))) {
      throw new DomainError('VALIDATION', 'Salve suas medidas antes de gerar o código.');
    }
    return this.shareCode.generate(userId);
  }
}
