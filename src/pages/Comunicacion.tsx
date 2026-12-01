import { useState } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useTeam } from '../contexts/TeamContext';
import { useNotices, useCarPool, useGallery } from '../hooks/useComunicacion';
import { Megaphone, Car, Image as ImageIcon, Pin } from 'lucide-react';
import styles from './Comunicacion.module.css';

type Tab = 'avisos' | 'carpool' | 'galeria';

export function Comunicacion() {
  const { teamId } = useTeam();
  const { notices, loading: noticesLoading } = useNotices(teamId);
  const { offers, loading: carPoolLoading } = useCarPool(teamId);
  const { items: galleryItems, loading: galleryLoading } = useGallery(teamId);
  const [tab, setTab] = useState<Tab>('avisos');

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Comunicación</h1>
        <p>Muro de avisos, car pooling y galería de fotos</p>
      </header>

      <div className={styles.tabs}>
        <button
          type="button"
          className={tab === 'avisos' ? styles.tabActive : styles.tab}
          onClick={() => setTab('avisos')}
        >
          <Megaphone size={18} />
          Avisos
        </button>
        <button
          type="button"
          className={tab === 'carpool' ? styles.tabActive : styles.tab}
          onClick={() => setTab('carpool')}
        >
          <Car size={18} />
          Car pooling
        </button>
        <button
          type="button"
          className={tab === 'galeria' ? styles.tabActive : styles.tab}
          onClick={() => setTab('galeria')}
        >
          <ImageIcon size={18} />
          Galería
        </button>
      </div>

      {tab === 'avisos' && (
        <section className={styles.section}>
          {noticesLoading ? (
            <p className={styles.loading}>Cargando avisos...</p>
          ) : (
            <ul className={styles.noticeList}>
              {notices.map((n) => (
                <li key={n.id} className={n.pinned ? styles.noticePinned : ''}>
                  {n.pinned && <Pin size={16} className={styles.pinIcon} />}
                  <h3>{n.title}</h3>
                  <p className={styles.noticeBody}>{n.body}</p>
                  <time className={styles.noticeTime}>
                    {format(new Date(n.createdAt), "d MMM y, HH:mm", { locale: es })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === 'carpool' && (
        <section className={styles.section}>
          {carPoolLoading ? (
            <p className={styles.loading}>Cargando ofertas...</p>
          ) : (
            <ul className={styles.carpoolList}>
              {offers.map((o) => (
                <li key={o.id} className={styles.carpoolCard}>
                  <h3>{o.driverName}</h3>
                  <p><strong>Plazas:</strong> {o.seats}</p>
                  <p><strong>Origen:</strong> {o.origin}</p>
                  {o.notes && <p>{o.notes}</p>}
                  {o.phone && (
                    <a href={`tel:${o.phone}`} className={styles.phoneLink}>
                      {o.phone}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === 'galeria' && (
        <section className={styles.section}>
          {galleryLoading ? (
            <p className={styles.loading}>Cargando galería...</p>
          ) : (
            <div className={styles.galleryGrid}>
              {galleryItems.map((item) => (
                <figure key={item.id} className={styles.galleryItem}>
                  {item.type === 'image' ? (
                    <img src={item.url} alt={item.caption ?? ''} loading="lazy" />
                  ) : (
                    <video src={item.url} controls />
                  )}
                  {item.caption && <figcaption>{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
