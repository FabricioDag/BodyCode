import type {
    MeasurementRecord,
    Measurements
} from '../../domain/entities/Measurements';

export interface MeasurementsGateway {
    get(userId: string): Promise<MeasurementRecord | null>;

    save(
        userId: string,
        values: Measurements
    ): Promise<MeasurementRecord>;
}