import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Team } from '../types';

interface TeamContextValue {
  currentTeam: Team | null;
  teamId: string | null;
  setTeamId: (id: string | null) => void;
  teams: Team[];
  loading: boolean;
}

const TeamContext = createContext<TeamContextValue | null>(null);

const DEMO_TEAM_ID = 'demo-team';

export function TeamProvider({ children }: { children: React.ReactNode }) {
  const [teamId, setTeamId] = useState<string | null>(() => {
    return localStorage.getItem('teamId') || DEMO_TEAM_ID;
  });
  const [currentTeam, setCurrentTeam] = useState<Team | null>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (teamId) localStorage.setItem('teamId', teamId);
  }, [teamId]);

  useEffect(() => {
    let cancelled = false;
    const demo: Team = {
      id: DEMO_TEAM_ID,
      name: 'Escuela Infantil Demo',
      category: 'Sub-10',
      season: new Date().getFullYear().toString(),
    };
    async function load() {
      try {
        if (!db) throw new Error('No Firebase');
        const teamsSnap = await getDocs(collection(db, 'teams'));
        const list = teamsSnap.docs.map((d) => ({ id: d.id, ...d.data() } as Team));
        if (!cancelled) setTeams(list);
        if (teamId && list.length === 0) {
          if (!cancelled) {
            setTeams([demo]);
            setCurrentTeam(demo);
          }
        } else if (teamId) {
          const t = list.find((x) => x.id === teamId) ?? list[0];
          if (!cancelled) {
            setCurrentTeam(t ?? null);
            if (t && teamId !== t.id) setTeamId(t.id);
          }
        }
      } catch {
        if (!cancelled) {
          setTeams([demo]);
          setCurrentTeam(demo);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, [teamId]);

  const value: TeamContextValue = {
    currentTeam,
    teamId,
    setTeamId,
    teams,
    loading,
  };

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>;
}

export function useTeam() {
  const ctx = useContext(TeamContext);
  if (!ctx) throw new Error('useTeam must be used within TeamProvider');
  return ctx;
}
