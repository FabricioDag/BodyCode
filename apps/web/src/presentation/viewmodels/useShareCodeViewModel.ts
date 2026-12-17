
import { useEffect, useState } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import type { ShareCode } from '../../domain/entities';
import { toViewError } from './toViewError';

export function useShareCodeViewModel(userId: string) {
  const useCases = useUseCases();

  const [shareCode, setShareCode] = useState<ShareCode | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [revoking, setRevoking] = useState(false);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setShareCode(null);
    setError(null);

    useCases.getShareCode.execute(userId)
      .then((code) => {
        if (!active) return;
        setShareCode(code);
      })
      .catch((err) => {
        if (!active) return;
        setError(toViewError(err).message);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [useCases, userId]);

  const generate = async () => {
    setGenerating(true);
    setError(null);
    setCopied(false);

    try {
      const code = await useCases.generateShareCode.execute(
        userId,
        true
      );

      setShareCode(code);
    } catch (err) {
      setError(toViewError(err).message);
    } finally {
      setGenerating(false);
    }
  };

  const copy = async () => {
    if (!shareCode) return;

    try {
      await navigator.clipboard.writeText(shareCode.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError(
        'Não foi possível copiar. Selecione o código e copie manualmente.'
      );
    }
  };

  const revoke = async () => {
    setRevoking(true);
    setError(null);

    try {
      await useCases.revokeShareCode.execute(userId);

      setShareCode(null);
      setCopied(false);

    } catch (err) {
      setError(toViewError(err).message);

    } finally {
      setRevoking(false);
    }
  };

  return {
    shareCode,
    loading,
    generating,
    error,
    copied,
    generate,
    copy,
    revoke,
    revoking,
  };
}
