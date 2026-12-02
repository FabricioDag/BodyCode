import { useShareCodeViewModel } from '../viewmodels/useShareCodeViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';

export function ShareCodePanel({ userId }: { userId: string }) {
  const vm = useShareCodeViewModel(userId);
  if (vm.loading) return null;

  return (
    <section className="card share">
      <h2 className="card__title">Compartilhar medidas</h2>
      <p className="card__text">
        Ao gerar um código, você autoriza que quem o receber consulte suas medidas. O código só é criado quando você pedir.
      </p>
      {vm.error && <Alert>{vm.error}</Alert>}
      {vm.shareCode && (
        <div className="share__code">
          <code className="share__value" aria-label="Código de compartilhamento">{vm.shareCode.code}</code>
          <Button variant="ghost" onClick={vm.copy}>{vm.copied ? 'Copiado' : 'Copiar código'}</Button>
        </div>
      )}
      <Button variant={vm.shareCode ? 'ghost' : 'primary'} onClick={vm.generate} loading={vm.generating}>
        {vm.shareCode ? 'Gerar novo código' : 'Permitir e gerar código de compartilhamento'}
      </Button>
    </section>
  );
}
