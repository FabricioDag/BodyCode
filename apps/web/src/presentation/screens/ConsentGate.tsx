import type { useConsentViewModel } from '../viewmodels/useConsentViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';

type Vm = ReturnType<typeof useConsentViewModel>;

export function ConsentGate({ vm }: { vm: Vm }) {
  return (
    <section className="card consent">
      <h2 className="card__title">Antes de começar</h2>
      <p className="card__text">
        Suas medidas são dados pessoais. Precisamos do seu aceite para guardá-las e para usar cookies de sessão.
      </p>
      {vm.error && <Alert>{vm.error}</Alert>}
      <Checkbox checked={vm.terms} onChange={(e) => vm.setTerms(e.target.checked)}>
        Li e aceito os <a href="#termos" className="link">Termos de uso e a Política de Privacidade (LGPD)</a>.
      </Checkbox>
      <Checkbox checked={vm.cookies} onChange={(e) => vm.setCookies(e.target.checked)}>
        Aceito o uso de <a href="#cookies" className="link">cookies</a> necessários ao funcionamento do app.
      </Checkbox>
      <Button onClick={vm.accept} disabled={!vm.canAccept} loading={vm.submitting}>
        Aceitar e continuar
      </Button>
    </section>
  );
}
