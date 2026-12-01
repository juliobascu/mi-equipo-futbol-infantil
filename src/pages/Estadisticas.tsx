import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useTeam } from '../contexts/TeamContext';
import { usePlayers } from '../hooks/usePlayers';
import { useStats } from '../hooks/useStats';
import { SkillRadar } from '../components/Estadisticas/SkillRadar';
import { Award as AwardIcon, Trophy, Target } from 'lucide-react';
import styles from './Estadisticas.module.css';

export function Estadisticas() {
  const { teamId } = useTeam();
  const { players, loading: playersLoading } = usePlayers(teamId);
  const { stats, skills, awards, loading: statsLoading } = useStats(teamId, players.map((p) => p.id));
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  useEffect(() => {
    if (players.length && (!selectedPlayerId || !players.some((p) => p.id === selectedPlayerId))) {
      setSelectedPlayerId(players[0].id);
    }
  }, [players, selectedPlayerId]);

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId);
  const selectedStats = stats.find((s) => s.playerId === selectedPlayerId);
  const selectedSkills = skills.find((s) => s.playerId === selectedPlayerId);
  const playerAwards = awards.filter((a) => a.playerId === selectedPlayerId);

  const loading = playersLoading || statsLoading;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Estadísticas y progreso</h1>
        <p>Seguimiento deportivo, evaluación de habilidades y premios digitales</p>
      </header>

      {loading ? (
        <p className={styles.loading}>Cargando...</p>
      ) : (
        <>
          <section className={styles.selector}>
            <label>Jugador:</label>
            <select
              value={selectedPlayerId ?? ''}
              onChange={(e) => setSelectedPlayerId(e.target.value || null)}
              className={styles.select}
            >
              <option value="">Seleccionar</option>
              {players.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </section>

          {selectedPlayer && (
            <div className={styles.grid}>
              <div className={styles.card}>
                <h2>
                  <Target size={20} />
                  Estadísticas
                </h2>
                {selectedStats ? (
                  <ul className={styles.statsList}>
                    <li><span>Goles</span> <strong>{selectedStats.goals}</strong></li>
                    <li><span>Asistencias</span> <strong>{selectedStats.assists}</strong></li>
                    <li><span>Minutos jugados</span> <strong>{selectedStats.minutesPlayed}</strong></li>
                    {selectedStats.cleanSheets > 0 && (
                      <li><span>Porterías a cero</span> <strong>{selectedStats.cleanSheets}</strong></li>
                    )}
                  </ul>
                ) : (
                  <p className={styles.noData}>Sin estadísticas aún</p>
                )}
              </div>

              <div className={styles.card}>
                <h2>
                  <Trophy size={20} />
                  Pentágono de habilidades
                </h2>
                {selectedSkills ? (
                  <SkillRadar scores={selectedSkills.scores} />
                ) : (
                  <p className={styles.noData}>Sin evaluación de habilidades</p>
                )}
              </div>

              <div className={styles.card + ' ' + styles.awardsCard}>
                <h2>
                  <AwardIcon size={20} />
                  Premios digitales
                </h2>
                {playerAwards.length > 0 ? (
                  <ul className={styles.awardsList}>
                    {playerAwards.map((a) => (
                      <li key={a.id}>
                        <span className={styles.awardTitle}>{a.title}</span>
                        <span className={styles.awardDate}>
                          {format(new Date(a.awardedAt), "d MMM y", { locale: es })}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.noData}>Aún no tiene premios</p>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
