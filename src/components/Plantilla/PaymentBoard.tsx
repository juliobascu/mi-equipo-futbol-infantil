import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Check, Clock, AlertCircle } from 'lucide-react';
import type { PaymentRecord, Player } from '../../types';
import styles from './PaymentBoard.module.css';

const typeLabels: Record<PaymentRecord['type'], string> = {
  monthly: 'Cuota mensual',
  uniform: 'Uniforme',
  tournament: 'Inscripción torneo',
};

const statusConfig = {
  paid: { icon: Check, label: 'Pagado', className: styles.statusPaid },
  pending: { icon: Clock, label: 'Pendiente', className: styles.statusPending },
  overdue: { icon: AlertCircle, label: 'Vencido', className: styles.statusOverdue },
};

interface PaymentBoardProps {
  payments: PaymentRecord[];
  players: Player[];
}

function getPlayerName(players: Player[], playerId: string) {
  return players.find((p) => p.id === playerId)?.name ?? '—';
}

export function PaymentBoard({ payments, players }: PaymentBoardProps) {
  const sorted = [...payments].sort(
    (a, b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime()
  );

  return (
    <div className={styles.board}>
      <h2 className={styles.boardTitle}>Control de pagos</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Jugador</th>
              <th>Concepto</th>
              <th>Importe</th>
              <th>Vencimiento</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((pay) => {
              const config = statusConfig[pay.status];
              const Icon = config.icon;
              return (
                <tr key={pay.id}>
                  <td className={styles.playerName}>{getPlayerName(players, pay.playerId)}</td>
                  <td>{typeLabels[pay.type]}</td>
                  <td>{pay.amount} €</td>
                  <td>{format(new Date(pay.dueDate), 'd MMM y', { locale: es })}</td>
                  <td>
                    <span className={config.className}>
                      <Icon size={16} />
                      {config.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
