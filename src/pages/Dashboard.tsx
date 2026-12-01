import { Link } from 'react-router-dom';
import { useTeam } from '../contexts/TeamContext';
import { Users, Calendar, Trophy, MessageSquare, ArrowRight } from 'lucide-react';
import styles from './Dashboard.module.css';

const shortcuts = [
  { to: '/plantilla', label: 'Plantilla', icon: Users, desc: 'Jugadores y fichas' },
  { to: '/calendario', label: 'Calendario', icon: Calendar, desc: 'Entrenamientos y partidos' },
  { to: '/estadisticas', label: 'Estadísticas', icon: Trophy, desc: 'Seguimiento y premios' },
  { to: '/comunicacion', label: 'Comunicación', icon: MessageSquare, desc: 'Avisos y galería' },
];

export function Dashboard() {
  const { currentTeam } = useTeam();

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Inicio</h1>
        {currentTeam && (
          <p className={styles.subtitle}>
            {currentTeam.name} · {currentTeam.category}
          </p>
        )}
      </header>

      <section className={styles.welcome}>
        <p>
          Bienvenido a <strong>Mi Equipo</strong>. Desde aquí puedes acceder a la plantilla, el calendario,
          las estadísticas y la comunicación del equipo.
        </p>
      </section>

      <div className={styles.grid}>
        {shortcuts.map(({ to, label, icon: Icon, desc }) => (
          <Link key={to} to={to} className={styles.card}>
            <div className={styles.cardIcon}>
              <Icon size={28} />
            </div>
            <div className={styles.cardContent}>
              <h2>{label}</h2>
              <p>{desc}</p>
            </div>
            <ArrowRight size={20} className={styles.arrow} />
          </Link>
        ))}
      </div>
    </div>
  );
}
