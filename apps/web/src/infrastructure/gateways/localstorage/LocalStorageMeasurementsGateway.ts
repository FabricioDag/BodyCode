import type { MeasurementsGateway } from '../../../application/ports/MeasurementsGateway';
import type { MeasurementRecord, Measurements } from '../../../domain/entities';
import { LocalStorageStore, simulateLatency } from '../../storage/LocalStorageStore';

export class LocalStorageMeasurementsGateway implements MeasurementsGateway {
  constructor(private readonly store: LocalStorageStore) { }

  private key = (userId: string) => `bodycode:measurements:${userId}`;

  async get(userId: string): Promise<MeasurementRecord | null> {
    await simulateLatency(100);
    return this.store.read<MeasurementRecord | null>(this.key(userId), null);
  }

  async save(userId: string, values: Measurements): Promise<MeasurementRecord> {
    await simulateLatency();
    const record: MeasurementRecord = { values, updatedAt: new Date().toISOString() };
    this.store.write(this.key(userId), record);
    return record;
  }

  delete(userId: string): Promise<void> {
    throw new Error(`Method not implemented. ${userId}`);
  }
}
