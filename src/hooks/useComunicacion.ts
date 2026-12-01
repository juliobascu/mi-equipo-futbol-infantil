import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Notice, CarPoolOffer, GalleryItem } from '../types';

function buildDemoNotices(teamId: string): Notice[] {
  return [
    {
      id: 'n1',
      title: 'Entrenamiento cancelado por lluvia',
      body: 'El entrenamiento de mañana jueves queda suspendido por previsión de lluvia. Os avisaremos si hay recuperación.',
      authorId: 'coach',
      teamId,
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      pinned: true,
    },
    {
      id: 'n2',
      title: 'Convocatoria partido sábado',
      body: 'Lista de convocados para el partido del sábado a las 11:00 en Campo Los Álamos. Confirmad asistencia antes del viernes.',
      authorId: 'coach',
      teamId,
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      pinned: false,
    },
  ];
}

function buildDemoCarPool(teamId: string): CarPoolOffer[] {
  return [
    {
      id: 'c1',
      eventId: 'ev-0',
      driverId: 'parent1',
      driverName: 'María G.',
      phone: '+34 600 111 222',
      seats: 3,
      origin: 'Zona Centro',
      notes: 'Salida a las 10:15',
      passengerIds: [],
    },
  ];
}

function buildDemoGallery(teamId: string): GalleryItem[] {
  return [
    {
      id: 'g1',
      teamId,
      url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
      type: 'image',
      caption: 'Partido vs. Norte - Gol de Lucas',
      uploadedBy: 'coach',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'g2',
      teamId,
      url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
      type: 'image',
      caption: 'Entrenamiento técnico',
      uploadedBy: 'coach',
      createdAt: new Date().toISOString(),
    },
  ];
}

export function useNotices(teamId: string | null) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId) {
      setNotices([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const q = query(
          collection(db, 'notices'),
          where('teamId', '==', teamId)
        );
        const snap = await getDocs(q);
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Notice))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (!cancelled) setNotices(list.length ? list : buildDemoNotices(teamId));
      } catch {
        if (!cancelled) setNotices(buildDemoNotices(teamId));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  return { notices, loading };
}

export function useCarPool(teamId: string | null) {
  const [offers, setOffers] = useState<CarPoolOffer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId) {
      setOffers([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const snap = await getDocs(collection(db, 'carPool'));
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as CarPoolOffer));
        if (!cancelled) setOffers(list.length ? list : buildDemoCarPool(teamId));
      } catch {
        if (!cancelled) setOffers(buildDemoCarPool(teamId));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  return { offers, loading };
}

export function useGallery(teamId: string | null) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId) {
      setItems([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const q = query(
          collection(db, 'gallery'),
          where('teamId', '==', teamId)
        );
        const snap = await getDocs(q);
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as GalleryItem))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        if (!cancelled) setItems(list.length ? list : buildDemoGallery(teamId));
      } catch {
        if (!cancelled) setItems(buildDemoGallery(teamId));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  return { items, loading };
}
