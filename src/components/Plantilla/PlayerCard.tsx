import type { Player } from '../../types';
import styles from './PlayerCard.module.css';

interface PlayerCardProps {
  player: Player;
  isSelected: boolean;
  onSelect: () => void;
}

export function PlayerCard({ player, isSelected, onSelect }: PlayerCardProps) {
  const age = player.birthDate
    ? new Date().getFullYear() - new Date(player.birthDate).getFullYear()
    : null;

  return (
    <button
      type="button"
      className={`${styles.card} ${isSelected ? styles.selected : ''}`}
      onClick={onSelect}
    >
      <div className={styles.avatar}>
        {player.photoURL ? (
          <img src={player.photoURL} alt="" />
        ) : (
          <span>{player.name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <div className={styles.info}>
        <strong>{player.name}</strong>
        <span>{player.position}</span>
        {age != null && <span className={styles.age}>{age} años</span>}
      </div>
    </button>
  );
}
