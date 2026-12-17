
import { useRegisterViewModel } from '../viewmodels/useRegisterViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';
import { TextField } from '../components/TextField';

// Cadastro anônimo — implementação futura.
// import { SegmentedControl } from '../components/SegmentedControl';
// import type { AccountType } from '../../domain/entities';

/*
const ACCOUNT_OPTIONS: { value: AccountType; label: string; description: string }[] = [
  { value: 'identified', label: 'Conta com e-mail', description: 'Recuperação de senha por e-mail' },
  { value: 'anonymous', label: 'Conta anônima', description: 'Só apelido e senha' },
];
*/

export function RegisterForm({ onGoToLogin }: { onGoToLogin: () => void }) {
  const vm = useRegisterViewModel();
  const f = vm.fieldErrors;

  return (
    <form className="form" onSubmit={vm.submit} noValidate>
      <h1 className="form__title">Criar conta</h1>

      {/* Cadastro anônimo temporariamente desabilitado.
      <SegmentedControl
        ariaLabel="Tipo de conta"
        options={ACCOUNT_OPTIONS}
        value={vm.accountType}
        onChange={vm.changeAccountType}
      />
      */}

      {vm.error && <Alert>{vm.error}</Alert>}

      <div className="form__row">
        <TextField
          label="Nome"
          value={vm.firstName}
          onChange={(e) => vm.setFirstName(e.target.value)}
          error={f.firstName}
          autoComplete="given-name"
        />

        <TextField
          label="Sobrenome (opcional)"
          value={vm.lastName}
          onChange={(e) => vm.setLastName(e.target.value)}
          autoComplete="family-name"
        />
      </div>

      <TextField
        label="E-mail"
        type="email"
        value={vm.email}
        onChange={(e) => vm.setEmail(e.target.value)}
        error={f.email}
        autoComplete="email"
      />

      {/* Formulário de cadastro anônimo — implementação futura.
      {vm.accountType === 'anonymous' && (
        <>
          <div className="nickname">
            <span className="nickname__label">Seu apelido</span>
            <strong className="nickname__value">
              {vm.nickname || '…'}
            </strong>

            <button
              type="button"
              className="link"
              onClick={vm.regenerateNickname}
              disabled={vm.nicknameLoading}
            >
              Gerar outro
            </button>

            {f.nickname && (
              <p className="field__error">{f.nickname}</p>
            )}
          </div>

          <Alert tone="info">
            Sem e-mail, não há como recuperar a senha.
            Guarde seu apelido e sua senha.
          </Alert>
        </>
      )}
      */}

      <TextField
        label="Senha"
        type="password"
        value={vm.password}
        onChange={(e) => vm.setPassword(e.target.value)}
        error={f.password}
        hint="Mínimo de 8 caracteres."
        autoComplete="new-password"
      />

      <TextField
        label="Confirmar senha"
        type="password"
        value={vm.passwordConfirmation}
        onChange={(e) => vm.setPasswordConfirmation(e.target.value)}
        error={f.passwordConfirmation}
        autoComplete="new-password"
      />

      <Button type="submit" loading={vm.submitting}>
        Criar conta
      </Button>

      <p className="form__switch">
        Já tem conta?{' '}
        <button
          type="button"
          className="link"
          onClick={onGoToLogin}
        >
          Entrar
        </button>
      </p>
    </form>
  );
}
