
import { useMeasurementsViewModel } from '../viewmodels/useMeasurementsViewModel';
import { MEASUREMENT_META } from '../viewmodels/measurementsMeta';
import { MEASUREMENT_FIELDS } from '../../domain/entities';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { TextField } from '../components/TextField';

export function MeasurementsForm({ userId }: { userId: string }) {
  const vm = useMeasurementsViewModel(userId);

  if (vm.loading) {
    return (
      <section className="card">
        <p className="card__text">Carregando suas medidas…</p>
      </section>
    );
  }

  const handleDeleteAll = async () => {
    const confirmed = window.confirm(
      'Deseja excluir todas as suas medidas? ' +
      'Seu código de compartilhamento também será revogado.'
    );

    if (confirmed) {
      await vm.deleteAll();
    }
  };

  return (
    <form className="card" onSubmit={vm.submit} noValidate>
      <h2 className="card__title">Suas medidas</h2>

      <ProgressBar
        value={vm.filledCount}
        max={vm.totalCount}
        label={`${vm.filledCount} de ${vm.totalCount} preenchidas`}
      />

      {vm.error && <Alert>{vm.error}</Alert>}

      <div className="measure-grid">
        {MEASUREMENT_FIELDS.map((field) => {
          const meta = MEASUREMENT_META[field];

          return (
            <div className="measure-field" key={field}>
              <TextField
                label={meta.label}
                suffix={meta.unit}
                hint={meta.hint}
                inputMode="decimal"
                placeholder="0"
                value={vm.form[field]}
                onChange={(e) =>
                  vm.setValue(field, e.target.value)
                }
                error={vm.fieldErrors[field]}
                disabled={vm.saving || vm.deleting}
              />

              <button
                type="button"
                className="measure-clear"
                aria-label={`Limpar ${meta.label}`}
                title={`Limpar ${meta.label}`}
                disabled={
                  !vm.form[field] ||
                  vm.saving ||
                  vm.deleting
                }
                onClick={() => vm.setValue(field, '')}
              >
                ×
              </button>
            </div>
          );
        })}
      </div>

      <div className="card__actions">
        <Button
          type="submit"
          loading={vm.saving}
          disabled={vm.deleting}
        >
          Salvar medidas
        </Button>

        <Button
          type="button"
          variant="ghost"
          loading={vm.deleting}
          disabled={vm.saving || vm.deleting}
          onClick={handleDeleteAll}
        >
          Excluir todas as medidas
        </Button>

        {vm.savedAt && (
          <span className="saved">
            Salvo em{' '}
            {new Date(vm.savedAt).toLocaleString('pt-BR')}
          </span>
        )}
      </div>
    </form>
  );
}
