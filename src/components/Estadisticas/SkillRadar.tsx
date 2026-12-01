import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { SkillScores } from '../../types';

const labels: Record<keyof SkillScores, string> = {
  technique: 'Técnica',
  speed: 'Velocidad',
  passing: 'Pase',
  shooting: 'Tiro',
  teamwork: 'Compañerismo',
};

interface SkillRadarProps {
  scores: SkillScores;
}

export function SkillRadar({ scores }: SkillRadarProps) {
  const data = (Object.keys(scores) as (keyof SkillScores)[]).map((key) => ({
    subject: labels[key],
    value: scores[key],
    fullMark: 100,
  }));

  return (
    <div style={{ width: '100%', height: 280 }}>
      <ResponsiveContainer>
        <RadarChart data={data}>
          <PolarGrid stroke="var(--color-border)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: 'var(--color-text-muted)', fontSize: 10 }}
          />
          <Radar
            name="Habilidades"
            dataKey="value"
            stroke="var(--color-primary)"
            fill="var(--color-primary)"
            fillOpacity={0.4}
            strokeWidth={2}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--color-text)',
            }}
            formatter={(value: number) => [value, 'Puntos']}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
