import { useState } from 'react';
import { format, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { useTeam } from '../contexts/TeamContext';
import { useEvents } from '../hooks/useEvents';
import { MapPin, Calendar as CalendarIcon, Clock } from 'lucide-react';
import styles from './Calendario.module.css';

export function Calendario() {
  const { teamId } = useTeam();
  const { events, loading } = useEvents(teamId);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const eventsByDay = events.reduce<Record<string, typeof events>>((acc, ev) => {
    const day = ev.start.slice(0, 10);
    if (!acc[day]) acc[day] = [];
    acc[day].push(ev);
    return acc;
  }, {});

  const days = [...new Set(events.map((e) => e.start.slice(0, 10)))].sort();
  const selectedDayEvents = selectedDate
    ? eventsByDay[format(selectedDate, 'yyyy-MM-dd')] ?? []
    : events.slice(0, 5);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Calendario</h1>
        <p>Entrenamientos, partidos y confirmación de asistencia (RSVP)</p>
      </header>

      {loading ? (
        <p className={styles.loading}>Cargando calendario...</p>
      ) : (
        <div className={styles.content}>
          <section className={styles.listSection}>
            <h2>Próximos eventos</h2>
            <ul className={styles.eventList}>
              {selectedDayEvents.map((ev) => (
                <li key={ev.id} className={styles.eventCard}>
                  <div className={styles.eventType}>{ev.type === 'match' ? 'Partido' : 'Entrenamiento'}</div>
                  <h3>{ev.title}</h3>
                  <div className={styles.eventMeta}>
                    <span>
                      <CalendarIcon size={14} />
                      {format(new Date(ev.start), "EEEE d 'de' MMMM", { locale: es })}
                    </span>
                    <span>
                      <Clock size={14} />
                      {format(new Date(ev.start), 'HH:mm')} - {format(new Date(ev.end), 'HH:mm')}
                    </span>
                    <a
                      href={ev.locationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.location}
                    >
                      <MapPin size={14} />
                      {ev.location}
                    </a>
                  </div>
                  {ev.description && <p className={styles.eventDesc}>{ev.description}</p>}
                  <div className={styles.rsvpBar}>
                    <span className={styles.rsvpLabel}>RSVP (padres):</span>
                    <span className={styles.rsvpPlaceholder}>Confirmar asistencia próximamente</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <aside className={styles.calendarAside}>
            <h3>Por fecha</h3>
            <div className={styles.dayList}>
              {days.map((day) => {
                const d = new Date(day);
                const isSelected = selectedDate && isSameDay(d, selectedDate);
                return (
                  <button
                    key={day}
                    type="button"
                    className={`${styles.dayBtn} ${isSelected ? styles.dayBtnActive : ''}`}
                    onClick={() => setSelectedDate(d)}
                  >
                    {format(d, 'EEE d MMM', { locale: es })}
                    <span className={styles.dayCount}>{eventsByDay[day]?.length ?? 0}</span>
                  </button>
                );
              })}
            </div>
            <p className={styles.hint}>
              Los padres podrán confirmar asistencia (RSVP) a cada partido. En una próxima versión se
              integrará el registro de puntualidad.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
