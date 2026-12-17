import { useEffect, useState, type FormEvent } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import { MEASUREMENT_FIELDS, type MeasurementField, type Measurements } from '../../domain/entities';
import type { FieldErrors } from '../../domain/errors/DomainError';
import { toViewError } from './toViewError';

type FormValues = Record<MeasurementField, string>;

const emptyForm = (): FormValues => ({ bust: '', chest: '', waist: '', hip: '', thigh: '', shoeSize: '' });

function toForm(values: Measurements): FormValues {
  const form = emptyForm();
  for (const f of MEASUREMENT_FIELDS) {
    const v = values[f];
    if (v !== undefined) form[f] = String(v);
  }
  return form;
}

function parseForm(form: FormValues): { values: Measurements; errors: FieldErrors } {
  const values: Measurements = {};
  const errors: FieldErrors = {};
  for (const f of MEASUREMENT_FIELDS) {
    const raw = form[f].trim().replace(',', '.');
    if (!raw) continue;
    const n = Number(raw);
    if (Number.isNaN(n)) errors[f] = 'Informe um número válido.';
    else values[f] = n;
  }
  return { values, errors };
}

export function useMeasurementsViewModel(userId: string) {
  const useCases = useUseCases();
  const [form, setForm] = useState<FormValues>(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;
    useCases.getMeasurements.execute(userId).then((record) => {
      if (!active) return;
      if (record) {
        setForm(toForm(record.values));
        setSavedAt(record.updatedAt);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [useCases, userId]);

  const setValue = (field: MeasurementField, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const filledCount = MEASUREMENT_FIELDS.filter((f) => form[f].trim() !== '').length;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = parseForm(form);
    if (Object.keys(parsed.errors).length > 0) {
      setFieldErrors(parsed.errors);
      return;
    }
    setSaving(true);
    setFieldErrors({});
    try {
      const record = await useCases.saveMeasurements.execute(userId, parsed.values);
      setSavedAt(record.updatedAt);
    } catch (err) {
      const view = toViewError(err);
      setError(view.message);
      setFieldErrors(view.fields);
    } finally {
      setSaving(false);
    }
  };

  const deleteAll = async () => {
    if (deleting || saving) return;

    setDeleting(true);
    setError(null);

    try {
      await useCases.deleteMeasurements.execute(userId);

      setForm({
        bust: '',
        chest: '',
        waist: '',
        hip: '',
        thigh: '',
        shoeSize: '',
      });

      setSavedAt(null);
      setFieldErrors({});

    } catch (err) {
      setError(toViewError(err).message);
    } finally {
      setDeleting(false);
    }
  };

  return {
    form, setValue, fieldErrors, error, loading, saving, savedAt, submit,
    filledCount, totalCount: MEASUREMENT_FIELDS.length, deleting, deleteAll
  };
}
