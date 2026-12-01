import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Event } from '../types';

function buildDemoEvents(teamId: string): Event[] {
  const now = new Date();
  const events: Event[] = [];
  for (let i = -1; i <= 4; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i * 7);
    events.push({
      id: `ev-${i}`,
      title: i % 2 === 0 ? 'Entrenamiento' : 'Partido amistoso',
      type: i % 2 === 0 ? 'training' : 'match',
      start: new Date(d.setHours(17, 0, 0, 0)).toISOString(),
      end: new Date(d.setHours(18, 30, 0, 0)).toISOString(),
      location: 'Campo Municipal Los Álamos',
      locationUrl: 'https://www.google.com/maps/search/Campo+Municipal+Los+Álamos',
      teamId,
      description: i % 2 === 0 ? 'Entrenamiento técnico-táctico' : 'Vs. Escuela Deportiva Norte',
    });
  }
  return events.sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
}

export function useEvents(teamId: string | null) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId) {
      setEvents([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const q = query(collection(db, 'events'), where('teamId', '==', teamId));
        const snap = await getDocs(q);
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Event))
          .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
        if (!cancelled) {
          setEvents(list.length ? list : buildDemoEvents(teamId));
        }
      } catch {
        if (!cancelled) setEvents(buildDemoEvents(teamId));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  return { events, loading };
}
