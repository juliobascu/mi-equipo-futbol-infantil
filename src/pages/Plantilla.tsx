import { useState } from 'react';
import { useTeam } from '../contexts/TeamContext';
import { usePlayers } from '../hooks/usePlayers';
import { usePayments } from '../hooks/usePayments';
import { useAuth } from '../contexts/AuthContext';
import { PlayerCard } from '../components/Plantilla/PlayerCard';
import { PlayerDetail } from '../components/Plantilla/PlayerDetail';
import { PaymentBoard } from '../components/Plantilla/PaymentBoard';
import { User, Stethoscope, CreditCard } from 'lucide-react';
import styles from './Plantilla.module.css';

type Tab = 'list' | 'payments';

export function Plantilla() {
  const { teamId } = useTeam();
  const { profile, isCoach } = useAuth();
  const { players, loading } = usePlayers(teamId);
  const { payments, loading: paymentsLoading } = usePayments(teamId, players.map((p) => p.id));
  const [tab, setTab] = useState<Tab>('list');
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  const selectedPlayerData = players.find((p) => p.id === selectedPlayer);
  const canEdit = isCoach;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Plantilla</h1>
        <p>Jugadores, fichas personales, información médica y control de pagos</p>
      </header>

      <div className={styles.tabs}>
        <button
          type="button"
          className={tab === 'list' ? styles.tabActive : styles.tab}
          onClick={() => setTab('list')}
        >
          <User size={18} />
          Jugadores
        </button>
        {canEdit && (
          <button
            type="button"
            className={tab === 'payments' ? styles.tabActive : styles.tab}
            onClick={() => setTab('payments')}
          >
            <CreditCard size={18} />
            Pagos
          </button>
        )}
      </div>

      {tab === 'list' && (
        <div className={styles.content}>
          <section className={styles.listSection}>
            {loading ? (
              <p className={styles.loading}>Cargando jugadores...</p>
            ) : (
              <ul className={styles.playerList}>
                {players.map((player) => (
                  <li key={player.id}>
                    <PlayerCard
                      player={player}
                      isSelected={selectedPlayer === player.id}
                      onSelect={() => setSelectedPlayer(selectedPlayer === player.id ? null : player.id)}
                    />
                  </li>
                ))}
              </ul>
            )}
          </section>
          <aside className={styles.detailSection}>
            {selectedPlayerData ? (
              <PlayerDetail
                player={selectedPlayerData}
                onClose={() => setSelectedPlayer(null)}
                canEdit={canEdit}
              />
            ) : (
              <div className={styles.placeholder}>
                <Stethoscope size={48} className={styles.placeholderIcon} />
                <p>Selecciona un jugador para ver su ficha, datos médicos y contactos.</p>
              </div>
            )}
          </aside>
        </div>
      )}

      {tab === 'payments' && (
        <div className={styles.paymentsWrap}>
          {paymentsLoading ? (
            <p className={styles.loading}>Cargando pagos...</p>
          ) : (
            <PaymentBoard payments={payments} players={players} />
          )}
        </div>
      )}
    </div>
  );
}
