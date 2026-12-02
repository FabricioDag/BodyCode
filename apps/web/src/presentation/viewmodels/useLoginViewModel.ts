import { useState, type FormEvent } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import { useSession } from '../providers/SessionProvider';
import type { FieldErrors } from '../../domain/errors/DomainError';
import { toViewError } from './toViewError';

export function useLoginViewModel() {
  const useCases = useUseCases();
  const { setUser } = useSession();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      setUser(await useCases.login.execute({ identifier, password }));
    } catch (err) {
      const view = toViewError(err);
      setError(view.message);
      setFieldErrors(view.fields);
    } finally {
      setSubmitting(false);
    }
  };

  return { identifier, setIdentifier, password, setPassword, fieldErrors, error, submitting, submit };
}
