import type { MeasurementsGateway } from '../../ports/MeasurementsGateway';
import type { MeasurementRecord } from '../../../domain/entities';

export class GetMeasurements {
  constructor(private readonly measurements: MeasurementsGateway) {}
  execute(userId: string): Promise<MeasurementRecord | null> {
    return this.measurements.get(userId);
  }
}
