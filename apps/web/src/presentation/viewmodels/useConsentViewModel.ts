import { useEffect, useState } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import { toViewError } from './toViewError';

export function useConsentViewModel(userId: string) {
  const useCases = useUseCases();
  const [loading, setLoading] = useState(true);
  const [accepted, setAccepted] = useState(false);
  const [terms, setTerms] = useState(false);
  const [cookies, setCookies] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    useCases.getConsent.execute(userId).then((c) => {
      if (!active) return;
      setAccepted(Boolean(c));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [useCases, userId]);

  const accept = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await useCases.acceptConsent.execute(userId, { terms, cookies });
      setAccepted(true);
    } catch (err) {
      setError(toViewError(err).message);
    } finally {
      setSubmitting(false);
    }
  };

  return { loading, accepted, terms, setTerms, cookies, setCookies, canAccept: terms && cookies, submitting, error, accept };
}
