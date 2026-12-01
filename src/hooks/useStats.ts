import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { PlayerStats, PlayerSkills, Award } from '../types';

const seasonId = new Date().getFullYear().toString();

function buildDemoStats(playerIds: string[]) {
  return playerIds.map((playerId, i) => ({
    playerId,
    seasonId,
    goals: [3, 1, 0, 2, 5][i % 5],
    assists: [2, 4, 1, 3, 0][i % 5],
    minutesPlayed: [180, 220, 90, 200, 250][i % 5],
    cleanSheets: [0, 0, 2, 0, 0][i % 5],
  }));
}

function buildDemoSkills(playerIds: string[]) {
  return playerIds.map((playerId, i) => ({
    playerId,
    updatedAt: new Date().toISOString(),
    scores: {
      technique: [70, 85, 60, 80, 75][i % 5],
      speed: [80, 70, 65, 90, 85][i % 5],
      passing: [75, 90, 70, 85, 70][i % 5],
      shooting: [85, 65, 50, 88, 82][i % 5],
      teamwork: [90, 85, 95, 75, 88][i % 5],
    },
  }));
}

function buildDemoAwards(playerIds: string[]) {
  const types: Award['type'][] = ['player_of_match', 'teammate_of_week', 'top_scorer'];
  return playerIds.slice(0, 3).flatMap((playerId, i) =>
    [0, 1].map((j) => ({
      id: `award-${playerId}-${j}`,
      playerId,
      type: types[(i + j) % 3],
      title: j === 0 ? 'Jugador del partido' : 'Compañero de la semana',
      awardedAt: new Date(Date.now() - (i + j) * 7 * 24 * 60 * 60 * 1000).toISOString(),
    }))
  );
}

export function useStats(teamId: string | null, playerIds: string[]) {
  const [stats, setStats] = useState<PlayerStats[]>([]);
  const [skills, setSkills] = useState<PlayerSkills[]>([]);
  const [awards, setAwards] = useState<Award[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!teamId || playerIds.length === 0) {
      setStats([]);
      setSkills([]);
      setAwards([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const [statsSnap, skillsSnap, awardsSnap] = await Promise.all([
          getDocs(query(collection(db, 'playerStats'), where('seasonId', '==', seasonId))),
          getDocs(collection(db, 'playerSkills')),
          getDocs(collection(db, 'awards')),
        ]);
        const statsList = statsSnap.docs.map((d) => ({ ...d.data() } as PlayerStats));
        const skillsList = skillsSnap.docs.map((d) => ({ playerId: d.id, ...d.data() } as PlayerSkills));
        const awardsList = awardsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Award));
        if (!cancelled) {
          setStats(statsList.length ? statsList : buildDemoStats(playerIds));
          setSkills(skillsList.length ? skillsList : buildDemoSkills(playerIds));
          setAwards(awardsList.length ? awardsList : buildDemoAwards(playerIds));
        }
      } catch {
        if (!cancelled) {
          setStats(buildDemoStats(playerIds));
          setSkills(buildDemoSkills(playerIds));
          setAwards(buildDemoAwards(playerIds));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId, playerIds.join(',')]);

  return { stats, skills, awards, loading };
}
