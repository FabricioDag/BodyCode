export const MEASUREMENT_FIELDS = [
    'bust',
    'chest',
    'waist',
    'hip',
    'thigh',
    'shoeSize'
] as const;

export type MeasurementField =
    (typeof MEASUREMENT_FIELDS)[number];

export type Measurements = Partial<
    Record<MeasurementField, number>
>;

export interface MeasurementRecord {
    values: Measurements;
    updatedAt: string;
}