import { useConsentViewModel } from '../viewmodels/useConsentViewModel';
import { useSession } from '../providers/SessionProvider';
import { getDisplayName, type User } from '../../domain/entities';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { ConsentGate } from './ConsentGate';
import { MeasurementsForm } from './MeasurementsForm';
import { ShareCodePanel } from './ShareCodePanel';
import { ProfileArea } from './ProfileArea';

export function MeasurementsScreen({ user }: { user: User }) {
  const { logout } = useSession();
  const consent = useConsentViewModel(user.id);

  return (
    <div className="app-shell">
      <header className="topbar">
        <Logo />
        <div className="topbar__user">
          <span className="topbar__name">
            {getDisplayName(user)}
            {user.accountType === 'anonymous' && <span className="badge">anônima</span>}
          </span>
          <Button variant="ghost" onClick={logout}>Sair</Button>
        </div>
      </header>
      <main className="content">
        {consent.loading ? (
          <p className="card__text">Carregando…</p>
        ) : !consent.accepted ? (
          <ConsentGate vm={consent} />
        ) : (
          <>
            <MeasurementsForm userId={user.id} />
            <ShareCodePanel userId={user.id} />
            <ProfileArea />
          </>
        )}
      </main>
    </div>
  );
}
