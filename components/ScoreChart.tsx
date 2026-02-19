
import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { AnalysisBreakdown } from '../types';

interface ScoreChartProps {
  breakdown: AnalysisBreakdown;
}

const ScoreChart: React.FC<ScoreChartProps> = ({ breakdown }) => {
  const data = [
    { subject: 'Keywords', A: breakdown.keywords, fullMark: 30 },
    { subject: 'Structure', A: breakdown.structure, fullMark: 20 },
    { subject: 'Skills', A: breakdown.skills, fullMark: 20 },
    { subject: 'Formatting', A: breakdown.formatting, fullMark: 15 },
    { subject: 'Impact', A: breakdown.impact, fullMark: 15 },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#475569" strokeOpacity={0.4} />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em' }} 
          />
          <Radar
            name="Score"
            dataKey="A"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.4}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;
