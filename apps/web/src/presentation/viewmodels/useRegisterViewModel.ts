import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import { useSession } from '../providers/SessionProvider';
import type { AccountType } from '../../domain/entities';
import type { FieldErrors } from '../../domain/errors/DomainError';
import { toViewError } from './toViewError';

export function useRegisterViewModel() {
  const useCases = useUseCases();
  const { setUser } = useSession();

  const [accountType, setAccountType] = useState<AccountType>('identified');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [nickname, setNickname] = useState('');
  const [nicknameLoading, setNicknameLoading] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const regenerateNickname = useCallback(async () => {
    setNicknameLoading(true);
    try {
      setNickname(await useCases.generateNickname.execute());
    } finally {
      setNicknameLoading(false);
    }
  }, [useCases]);

  useEffect(() => {
    if (accountType === 'anonymous' && !nickname) void regenerateNickname();
  }, [accountType, nickname, regenerateNickname]);

  const changeAccountType = (type: AccountType) => {
    setAccountType(type);
    setFieldErrors({});
    setError(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== passwordConfirmation) {
      setFieldErrors({ passwordConfirmation: 'As senhas não conferem.' });
      return;
    }
    setSubmitting(true);
    setFieldErrors({});
    try {
      const user =
        accountType === 'identified'
          ? await useCases.registerIdentified.execute({ firstName, lastName, email, password })
          : await useCases.registerAnonymous.execute({ nickname, password });
      setUser(user);
    } catch (err) {
      const view = toViewError(err);
      setError(view.message);
      setFieldErrors(view.fields);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    accountType, changeAccountType,
    firstName, setFirstName, lastName, setLastName, email, setEmail,
    password, setPassword, passwordConfirmation, setPasswordConfirmation,
    nickname, nicknameLoading, regenerateNickname,
    fieldErrors, error, submitting, submit,
  };
}
