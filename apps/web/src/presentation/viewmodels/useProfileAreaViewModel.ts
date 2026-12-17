import { useState } from 'react';
import { useUseCases } from '../providers/ContainerProvider';
import { useSession } from '../providers/SessionProvider';
import { toViewError } from './toViewError';

export function useProfileViewModel() {
    const useCases = useUseCases();
    const { setUser } = useSession();

    const [confirming, setConfirming] = useState(false);
    const [confirmation, setConfirmation] = useState('');
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const canDelete = confirmation === 'EXCLUIR' && !deleting;

    const requestDeletion = () => {
        setError(null);
        setConfirmation('');
        setConfirming(true);
    };

    const cancelDeletion = () => {
        if (deleting) return;

        setConfirming(false);
        setConfirmation('');
        setError(null);
    };

    const deleteAccount = async () => {
        if (!canDelete) return;

        setDeleting(true);
        setError(null);

        try {
            await useCases.deleteAccount.execute();

            setUser(null);

        } catch (err) {
            setError(toViewError(err).message);
        } finally {
            setDeleting(false);
        }
    };

    return {
        confirming,
        confirmation,
        setConfirmation,
        deleting,
        error,
        canDelete,
        requestDeletion,
        cancelDeletion,
        deleteAccount,
    };
}