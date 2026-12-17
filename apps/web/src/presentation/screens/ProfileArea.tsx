import { useProfileViewModel } from '../viewmodels/useProfileAreaViewModel';
import { Alert } from '../components/Alert';
import { Button } from '../components/Button';

export function ProfileArea() {
    const vm = useProfileViewModel();

    return (
        <section className="card profile">
            <h2 className="card__title">
                Gerenciamento da conta
            </h2>

            <p className="card__text">
                Gerencie sua conta e seus dados pessoais.
            </p>

            <div className="profile__danger-zone">
                <h3 className="profile__subtitle">
                    Excluir minha conta
                </h3>

                <p className="card__text">
                    A exclusão da conta removerá permanentemente
                    suas medidas, seus códigos de compartilhamento
                    e seus dados pessoais. Esta ação não poderá
                    ser desfeita.
                </p>

                {vm.error && <Alert>{vm.error}</Alert>}

                {!vm.confirming ? (
                    <Button
                        variant="ghost"
                        onClick={vm.requestDeletion}
                    >
                        Excluir minha conta
                    </Button>
                ) : (
                    <div className="profile__confirmation">
                        <p className="card__text">
                            Digite EXCLUIR para confirmar
                            a exclusão permanente da sua conta.
                        </p>

                        <input
                            className="profile__input"
                            type="text"
                            aria-label="Confirmação de exclusão"
                            placeholder="EXCLUIR"
                            value={vm.confirmation}
                            disabled={vm.deleting}
                            onChange={(event) =>
                                vm.setConfirmation(event.target.value)
                            }
                        />

                        <div className="profile__actions">
                            <Button
                                variant="ghost"
                                onClick={vm.cancelDeletion}
                                disabled={vm.deleting}
                            >
                                Cancelar
                            </Button>

                            <Button
                                variant="primary"
                                disabled={!vm.canDelete}
                                loading={vm.deleting}
                                onClick={vm.deleteAccount}
                            >
                                Confirmar exclusão
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
