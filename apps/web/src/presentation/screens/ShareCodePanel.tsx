
import { useShareCodeViewModel } from '../viewmodels/useShareCodeViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';

export function ShareCodePanel({ userId }: { userId: string }) {
  const vm = useShareCodeViewModel(userId);

  if (vm.loading) return null;

  return (
    <section className="card share">
      <h2 className="card__title">
        Compartilhar medidas
      </h2>

      <p className="card__text">
        Ao gerar um código, você autoriza que qualquer
        pessoa ou aplicação que possua esse código
        consulte suas medidas. Você pode revogar essa
        autorização a qualquer momento.
      </p>

      {vm.error && <Alert>{vm.error}</Alert>}

      {vm.shareCode && (
        <div className="share__code">
          <code
            className="share__value"
            aria-label="Código de compartilhamento"
          >
            {vm.shareCode.code}
          </code>

          <Button variant="ghost" onClick={vm.copy}>
            {vm.copied ? 'Copiado' : 'Copiar código'}
          </Button>
        </div>
      )}

      <Button
        variant={vm.shareCode ? 'ghost' : 'primary'}
        onClick={vm.generate}
        loading={vm.generating}
        disabled={vm.revoking || vm.generating}
      >
        {vm.shareCode
          ? 'Gerar novo código'
          : 'Permitir e gerar código de compartilhamento'}
      </Button>

      {vm.shareCode && (
        <Button
          variant="ghost"
          onClick={vm.revoke}
          loading={vm.revoking}
          disabled={vm.generating || vm.revoking}
        >
          Revogar compartilhamento
        </Button>
      )}
    </section>
  );
}
