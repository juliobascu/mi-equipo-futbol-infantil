import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { PaymentRecord } from '../types';

function buildDemoPayments(playerIds: string[]): PaymentRecord[] {
  const types: PaymentRecord['type'][] = ['monthly', 'uniform', 'tournament'];
  const list: PaymentRecord[] = [];
  const now = new Date();
  playerIds.forEach((playerId, i) => {
    types.forEach((type, j) => {
      const due = new Date(now);
      due.setMonth(due.getMonth() - j);
      list.push({
        id: `pay-${playerId}-${type}-${j}`,
        playerId,
        type,
        amount: type === 'monthly' ? 25 : type === 'uniform' ? 45 : 30,
        dueDate: due.toISOString().slice(0, 10),
        status: i === 0 && j === 0 ? 'paid' : j === 1 ? 'pending' : 'overdue',
        paidAt: i === 0 && j === 0 ? now.toISOString() : undefined,
      });
    });
  });
  return list;
}

export function usePayments(teamId: string | null, playerIds: string[]) {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId) {
      setPayments([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const q = query(
          collection(db, 'payments'),
          where('playerId', 'in', playerIds.slice(0, 10))
        );
        const snap = await getDocs(q);
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as PaymentRecord));
        if (!cancelled) {
          setPayments(list.length ? list : buildDemoPayments(playerIds));
        }
      } catch {
        if (!cancelled) setPayments(buildDemoPayments(playerIds));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId, playerIds.join(',')]);

  return { payments, loading };
}
