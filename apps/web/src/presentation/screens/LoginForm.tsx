import { useLoginViewModel } from '../viewmodels/useLoginViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';

export function LoginForm({ onGoToRegister }: { onGoToRegister: () => void }) {
  const vm = useLoginViewModel();
  return (
    <form className="form" onSubmit={vm.submit} noValidate>
      <h1 className="form__title">Entrar</h1>
      <p className="form__subtitle">Use seu e-mail ou o apelido da conta anônima.</p>
      {vm.error && <Alert>{vm.error}</Alert>}
      <TextField
        label="E-mail ou apelido"
        value={vm.identifier}
        onChange={(e) => vm.setIdentifier(e.target.value)}
        error={vm.fieldErrors.identifier}
        autoComplete="username"
      />
      <TextField
        label="Senha"
        type="password"
        value={vm.password}
        onChange={(e) => vm.setPassword(e.target.value)}
        error={vm.fieldErrors.password}
        autoComplete="current-password"
      />
      <Button type="submit" loading={vm.submitting}>Entrar</Button>
      <p className="form__switch">
        Ainda não tem conta?{' '}
        <button type="button" className="link" onClick={onGoToRegister}>Criar conta</button>
      </p>
    </form>
  );
}
