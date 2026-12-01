import { Phone, Mail, AlertTriangle, X } from 'lucide-react';
import type { Player } from '../../types';
import styles from './PlayerDetail.module.css';

interface PlayerDetailProps {
  player: Player;
  onClose: () => void;
  canEdit: boolean;
}

export function PlayerDetail({ player, onClose, canEdit }: PlayerDetailProps) {
  const birth = player.birthDate
    ? new Date(player.birthDate).toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '—';
  const age = player.birthDate
    ? new Date().getFullYear() - new Date(player.birthDate).getFullYear()
    : null;

  return (
    <div className={styles.detail}>
      <div className={styles.detailHeader}>
        <div className={styles.detailAvatar}>
          {player.photoURL ? (
            <img src={player.photoURL} alt="" />
          ) : (
            <span>{player.name.slice(0, 2).toUpperCase()}</span>
          )}
        </div>
        <div className={styles.detailTitle}>
          <h2>{player.name}</h2>
          <p>{player.position} {age != null && ` · ${age} años`}</p>
        </div>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Cerrar">
          <X size={20} />
        </button>
      </div>

      <div className={styles.sections}>
        <section className={styles.section}>
          <h3>Datos personales</h3>
          <dl>
            <dt>Fecha de nacimiento</dt>
            <dd>{birth}</dd>
            <dt>Posición</dt>
            <dd>{player.position}</dd>
          </dl>
        </section>

        <section className={styles.section}>
          <h3>Contactos (padres/tutores)</h3>
          <ul className={styles.contacts}>
            {player.parentContacts.map((c, i) => (
              <li key={i}>
                <strong>{c.name}</strong> ({c.relation})
                <div className={styles.contactRow}>
                  <Phone size={14} />
                  <a href={`tel:${c.phone}`}>{c.phone}</a>
                </div>
                <div className={styles.contactRow}>
                  <Mail size={14} />
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h3>
            <AlertTriangle size={18} />
            Información médica
          </h3>
          <dl>
            <dt>Alergias</dt>
            <dd>
              {player.medicalInfo.allergies?.length
                ? player.medicalInfo.allergies.join(', ')
                : 'Ninguna'}
            </dd>
            <dt>Condiciones especiales</dt>
            <dd>{player.medicalInfo.conditions || 'Ninguna'}</dd>
            <dt>Contacto de emergencia</dt>
            <dd>
              {player.medicalInfo.emergencyContact} · {player.medicalInfo.emergencyPhone}
            </dd>
          </dl>
        </section>
      </div>
    </div>
  );
}
