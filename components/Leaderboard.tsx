
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React from 'react';
import { GameHistory } from '../types';
import { Trophy, Clock, History } from 'lucide-react';

interface LeaderboardProps {
  history: GameHistory[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ history }) => {
  if (history.length === 0) return null;

  // Calculate aggregated stats per user
  const stats: Record<string, { wins: number; total: number; lastPlayed: number }> = {};
  
  history.forEach(game => {
    // Normalize username to handle case sensitivity slightly better, though we display original
    const userKey = game.userName.trim();
    
    if (!stats[userKey]) {
      stats[userKey] = { wins: 0, total: 0, lastPlayed: 0 };
    }
    
    stats[userKey].total += 1;
    if (game.result === 'won') {
      stats[userKey].wins += 1;
    }
    stats[userKey].lastPlayed = Math.max(stats[userKey].lastPlayed, game.timestamp);
  });

  // Sort by Wins (desc), then Win Rate (desc), then Total Games (desc)
  const sortedUsers = Object.entries(stats)
    .sort(([, a], [, b]) => {
      if (b.wins !== a.wins) return b.wins - a.wins;
      const rateB = b.wins / b.total;
      const rateA = a.wins / a.total;
      if (rateB !== rateA) return rateB - rateA;
      return b.total - a.total;
    })
    .slice(0, 5); // Show Top 5

  return (
    <div className="w-full max-w-md mt-10 space-y-6 animate-fade-in text-right" dir="rtl">
      
      {/* Top Players Card */}
      <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <h3 className="font-semibold text-slate-200">استراتژیست‌های برتر</h3>
        </div>
        <div className="divide-y divide-slate-800/50">
            {sortedUsers.map(([name, stat], idx) => (
                <div key={name} className="p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors">
                    <div className="flex items-center gap-3">
                        <span className={`
                            w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold
                            ${idx === 0 ? 'bg-yellow-500/20 text-yellow-500' : 
                              idx === 1 ? 'bg-slate-300/20 text-slate-300' :
                              idx === 2 ? 'bg-amber-700/20 text-amber-700' : 'bg-slate-800 text-slate-500'}
                        `}>
                            {idx + 1}
                        </span>
                        <div>
                            <div className="font-medium text-slate-200">{name}</div>
                            <div className="text-xs text-slate-500">{((stat.wins / stat.total) * 100).toFixed(0)}% نرخ برد</div>
                        </div>
                    </div>
                    <div className="text-left" dir="ltr">
                        <div className="text-emerald-400 font-bold">{stat.wins} <span className="text-xs font-normal text-slate-500">برد</span></div>
                        <div className="text-slate-600 text-xs">{stat.total} بازی</div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* Recent Activity Card */}
      <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            <h3 className="font-semibold text-slate-200">فعالیت‌های اخیر</h3>
        </div>
         <div className="divide-y divide-slate-800/50 max-h-64 overflow-y-auto">
            {history.slice(0, 10).map((game) => (
                <div key={game.id} className="p-3 text-sm flex items-center justify-between hover:bg-slate-800/30">
                     <div className="flex flex-col">
                        <span className="font-medium text-slate-300">{game.userName}</span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {new Date(game.timestamp).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
                        </span>
                     </div>
                     <div className="flex flex-col items-end gap-1">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            game.result === 'won' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                            {game.result === 'won' ? 'برد' : 'باخت'}
                        </span>
                        <span className="text-slate-500 text-xs text-right">انتخاب: {game.userChoiceName}</span>
                     </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};