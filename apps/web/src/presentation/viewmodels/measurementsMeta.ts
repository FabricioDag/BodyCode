import type { MeasurementField } from '../../domain/entities';

export const MEASUREMENT_META: Record<MeasurementField, { label: string; unit: string; hint: string }> = {
  bust: { label: 'Busto', unit: 'cm', hint: 'Na parte mais cheia do busto.' },
  chest: { label: 'Tórax', unit: 'cm', hint: 'Logo abaixo do busto, com o corpo relaxado.' },
  waist: { label: 'Cintura', unit: 'cm', hint: 'Na parte mais estreita do tronco.' },
  hip: { label: 'Quadril', unit: 'cm', hint: 'Na parte mais larga do quadril.' },
  thigh: { label: 'Coxa', unit: 'cm', hint: 'Na parte mais larga da coxa.' },
  shoeSize: { label: 'Número de calçado', unit: 'nº', hint: 'Numeração brasileira.' },
};
