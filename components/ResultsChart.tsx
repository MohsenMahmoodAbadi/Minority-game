/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';
import { SimulationResult } from '../types';

interface ResultsChartProps {
  data: SimulationResult;
  userChoiceId: string;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg shadow-xl text-slate-100 text-right" dir="rtl">
        <p className="font-bold text-lg mb-1">{data.name}</p>
        <p className="text-sm text-slate-400">رای‌ها: <span className="text-white font-mono">{data.count}</span></p>
        <p className="text-sm text-slate-400">سهم: <span className="text-white font-mono">{data.percentage}%</span></p>
      </div>
    );
  }
  return null;
};

export const ResultsChart: React.FC<ResultsChartProps> = ({ data, userChoiceId }) => {
  // Sort data by count descending to show the "popularity contest" clearly.
  const sortedData = [...data.distribution].sort((a, b) => b.count - a.count);

  return (
    <div className="w-full h-[400px] mt-8 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={sortedData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            stroke="#94a3b8" 
            tick={{ fill: '#94a3b8', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            orientation="right" 
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff10' }} />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {sortedData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.hex} 
                strokeWidth={entry.name.toLowerCase() === userChoiceId ? 2 : 0}
                stroke="#fff"
                className="transition-all duration-500"
                fillOpacity={0.9}
              />
            ))}
            <LabelList 
                dataKey="percentage" 
                position="top" 
                formatter={(val: number) => `${val}%`} 
                style={{ fill: '#e2e8f0', fontSize: 12, fontWeight: 'bold' }} 
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};