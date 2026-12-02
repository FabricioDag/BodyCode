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

  useEffect(() => {
    let active = true;
    useCases.getShareCode.execute(userId).then((c) => {
      if (!active) return;
      setShareCode(c);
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
      setShareCode(await useCases.generateShareCode.execute(userId));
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
      setError('Não foi possível copiar. Selecione o código e copie manualmente.');
    }
  };

  return { shareCode, loading, generating, error, copied, generate, copy };
}
