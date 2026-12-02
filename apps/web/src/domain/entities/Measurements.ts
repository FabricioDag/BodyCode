export const MEASUREMENT_FIELDS = ['bust', 'chest', 'waist', 'hip', 'thigh', 'shoeSize'] as const;

export type MeasurementField = (typeof MEASUREMENT_FIELDS)[number];

export type Measurements = Partial<Record<MeasurementField, number>>;

export interface MeasurementRecord {
  values: Measurements;
  updatedAt: string;
}

export const MEASUREMENT_LIMITS: Record<MeasurementField, { min: number; max: number }> = {
  bust: { min: 50, max: 200 },
  chest: { min: 50, max: 200 },
  waist: { min: 40, max: 200 },
  hip: { min: 50, max: 220 },
  thigh: { min: 25, max: 120 },
  shoeSize: { min: 15, max: 55 },
};
