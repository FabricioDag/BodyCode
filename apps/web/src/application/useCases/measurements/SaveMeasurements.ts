import type { MeasurementsGateway } from '../../ports/MeasurementsGateway';
import type { ConsentGateway } from '../../ports/ConsentGateway';
import type { MeasurementRecord, Measurements } from '../../../domain/entities';
import { DomainError } from '../../../domain/errors/DomainError';
import { validateMeasurements } from '../../../domain/validation/validators';

export class SaveMeasurements {
  constructor(
    private readonly measurements: MeasurementsGateway,
    private readonly consent: ConsentGateway,
  ) {}

  async execute(userId: string, values: Measurements): Promise<MeasurementRecord> {
    if (!(await this.consent.get(userId))) {
      throw new DomainError('CONSENT_REQUIRED', 'Aceite os termos para salvar suas medidas.');
    }
    const errors = validateMeasurements(values);
    if (Object.keys(errors).length > 0) {
      throw new DomainError('VALIDATION', errors._form ?? 'Verifique as medidas informadas.', errors);
    }
    return this.measurements.save(userId, values);
  }
}
