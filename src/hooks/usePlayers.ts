import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Player } from '../types';

const DEMO_PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Lucas García',
    birthDate: '2015-03-12',
    position: 'Delantero',
    teamId: 'demo-team',
    createdAt: new Date().toISOString(),
    parentContacts: [
      { name: 'María García', phone: '+34 600 111 222', email: 'maria@email.com', relation: 'Madre' },
    ],
    medicalInfo: {
      allergies: ['Ninguna'],
      conditions: '',
      emergencyContact: 'María García',
      emergencyPhone: '+34 600 111 222',
    },
  },
  {
    id: '2',
    name: 'Martín López',
    birthDate: '2015-07-08',
    position: 'Mediocampista',
    teamId: 'demo-team',
    createdAt: new Date().toISOString(),
    parentContacts: [
      { name: 'Pedro López', phone: '+34 600 333 444', email: 'pedro@email.com', relation: 'Padre' },
    ],
    medicalInfo: {
      allergies: ['Frutos secos'],
      conditions: '',
      emergencyContact: 'Pedro López',
      emergencyPhone: '+34 600 333 444',
    },
  },
  {
    id: '3',
    name: 'Sofía Ruiz',
    birthDate: '2016-01-20',
    position: 'Portera',
    teamId: 'demo-team',
    createdAt: new Date().toISOString(),
    parentContacts: [
      { name: 'Ana Ruiz', phone: '+34 600 555 666', email: 'ana@email.com', relation: 'Madre' },
    ],
    medicalInfo: {
      allergies: [],
      conditions: '',
      emergencyContact: 'Ana Ruiz',
      emergencyPhone: '+34 600 555 666',
    },
  },
];

export function usePlayers(teamId: string | null) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!teamId) {
      setPlayers([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (!db) throw new Error('No Firebase');
        const q = query(collection(db, 'players'), where('teamId', '==', teamId));
        const snap = await getDocs(q);
        if (!cancelled) {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...d.data() } as Player))
            .sort((a, b) => a.name.localeCompare(b.name));
          setPlayers(list.length ? list : DEMO_PLAYERS);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Error al cargar');
          setPlayers(DEMO_PLAYERS);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  return { players, loading, error };
}
