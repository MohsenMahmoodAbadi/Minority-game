
/** @jsx React.createElement */
/** @jsxFrag React.Fragment */
import React, { useState, useEffect } from 'react';
import { ColorGrid } from './components/ColorGrid';
import { ResultsChart } from './components/ResultsChart';
import { Leaderboard } from './components/Leaderboard';
import { getGameCommentary } from './services/geminiService';
import { saveGame, getHistory } from './services/storageService';
import { GamePhase, SimulationResult, COLORS, GameHistory } from './types';
import { Trophy, Users, BarChart3, AlertCircle, PlayCircle, Loader2, ArrowLeft } from 'lucide-react';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('onboarding');
  const [userName, setUserName] = useState<string>('');
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<GameHistory[]>([]);

  // Load history on mount
  useEffect(() => {
    const currentHistory = getHistory();
    setHistory(currentHistory);
  }, []);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setPhase('intro');
    }
  };

  const handleSelectColor = async (colorId: string) => {
    setUserChoice(colorId);
    setPhase('loading');
    setError(null);

    try {
      // 1. Calculate Stats from Real History
      const currentHistory = getHistory();
      
      // Initialize counts
      const counts: Record<string, number> = {};
      COLORS.forEach(c => counts[c.id] = 0);
      
      // Tally past votes
      currentHistory.forEach(h => {
          if (counts[h.userChoiceId] !== undefined) {
              counts[h.userChoiceId]++;
          }
      });
      
      // Add current vote
      counts[colorId]++;
      
      const totalParticipants = currentHistory.length + 1;
      
      // Calculate derived stats
      const distribution = COLORS.map(c => ({
          name: c.name,
          count: counts[c.id],
          hex: c.hex,
          percentage: totalParticipants > 0 ? Math.round((counts[c.id] / totalParticipants) * 100) : 0
      }));

      // Determine Winner (Strict Minority)
      const minCount = Math.min(...Object.values(counts));
      const leastChosenIds = Object.keys(counts).filter(id => counts[id] === minCount);
      const leastChosenNames = leastChosenIds.map(id => COLORS.find(c => c.id === id)?.name || id).join('، ');
      
      const userResult = leastChosenIds.includes(colorId) ? 'won' : 'lost';
      const chosenName = COLORS.find(c => c.id === colorId)?.name || 'نامشخص';

      // 2. Get AI Commentary on the real situation
      const commentary = await getGameCommentary(userName, chosenName, distribution, userResult);
      
      const resultData: SimulationResult = {
          distribution,
          leastChosen: leastChosenNames,
          userResult,
          commentary,
          totalParticipants
      };
      
      setResult(resultData);
      
      // 3. Save Game
      const newGame: GameHistory = {
        id: Date.now().toString(36) + Math.random().toString(36).substring(2),
        timestamp: Date.now(),
        userName: userName,
        userChoiceId: colorId,
        userChoiceName: chosenName,
        leastChosen: leastChosenNames,
        result: userResult
      };

      const updatedHistory = saveGame(newGame);
      setHistory(updatedHistory);
      setPhase('results');

    } catch (err) {
      console.error(err);
      setError("امکان پردازش نتایج بازی وجود ندارد. لطفا دوباره تلاش کنید.");
      setPhase('error');
    }
  };

  const handleReset = () => {
    setUserChoice(null);
    setResult(null);
    setPhase('intro');
    setError(null);
  };

  const getUserColorName = () => {
    return COLORS.find(c => c.id === userChoice)?.name || 'نامشخص';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 selection:bg-indigo-500 selection:text-white overflow-x-hidden text-right" dir="rtl">
      
      {/* Header */}
      <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-indigo-400" />
          <h1 className="text-xl font-bold tracking-tight text-indigo-100">بازی اقلیت</h1>
        </div>
        {/* <div className="text-xs text-slate-500 font-mono hidden md:block">
            شبیه‌سازی شده توسط شما
        </div> */}
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex flex-col items-center relative z-0 mt-16 md:mt-0 mb-12">
        
        {phase === 'onboarding' && (
          <div className="flex flex-col items-center w-full animate-fade-in">
            <div className="w-full max-w-md p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl shadow-2xl z-20">
               <h2 className="text-3xl font-bold text-center mb-2 text-white">خوش آمدید</h2>
               <p className="text-slate-400 text-center mb-8">نام خود را وارد کنید تا به آزمایش زنده بپیوندید.</p>
               <form onSubmit={handleNameSubmit} className="space-y-6">
                  <div>
                     <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2 text-right">
                       نام بازیکن
                     </label>
                     <input 
                        type="text" 
                        id="name"
                        required
                        autoFocus
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder-slate-600 text-lg text-white text-right"
                        placeholder="مثال: آرش"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                     />
                  </div>
                  <button 
                    type="submit"
                    disabled={!userName.trim()}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 group"
                  >
                    شروع بازی
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  </button>
               </form>
            </div>
            
            {/* Show Leaderboard below login to encourage competition */}
            <Leaderboard history={history} />
          </div>
        )}

        {phase === 'intro' && (
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-4 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300 pb-2">
                از جمعیت پیشی بگیرید
              </h2>
              <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
               سلام <span className="text-white font-semibold">{userName}</span>. <br/>
                <strong className="text-indigo-300">رنگی را انتخاب کنید که فکر می‌کنید بازیکنان قبلی کمتر انتخاب کرده‌اند.</strong>
              </p>
              <p className="text-sm text-slate-500">
                داده‌ها بر اساس {history.length} انتخاب واقعی کاربران است.
              </p>
            </div>
            
            <ColorGrid onSelect={handleSelectColor} disabled={false} />
            
            <button 
               onClick={() => setPhase('onboarding')}
               className="text-slate-500 hover:text-slate-300 text-sm mt-8 underline decoration-slate-700 underline-offset-4"
            >
               تغییر کاربر
            </button>
          </div>
        )}

        {phase === 'loading' && (
          <div className="flex flex-col items-center justify-center space-y-6 animate-pulse mt-20">
            <div className="relative">
               <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 rounded-full"></div>
               <Loader2 className="w-16 h-16 text-indigo-400 animate-spin relative z-10" />
            </div>
            <div className="text-center space-y-2">
                <h3 className="text-2xl font-semibold text-white">در حال شمارش آراء...</h3>
                <p className="text-slate-400">مقایسه انتخاب شما با تاریخچه...</p>
            </div>
          </div>
        )}

        {phase === 'results' && result && userChoice && (
          <div className="w-full space-y-8 animate-slide-up">
            
            {/* Outcome Banner */}
            <div className={`
              p-6 rounded-2xl border flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl
              ${result.userResult === 'won' 
                ? 'bg-emerald-950/40 border-emerald-500/30 shadow-emerald-900/20' 
                : 'bg-rose-950/40 border-rose-500/30 shadow-rose-900/20'}
            `}>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${result.userResult === 'won' ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
                  {result.userResult === 'won' ? <Trophy className="w-8 h-8 text-emerald-400" /> : <Users className="w-8 h-8 text-rose-400" />}
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white text-right">
                    {result.userResult === 'won' ? `${userName} برنده شد!` : `${userName} باخت`}
                  </h2>
                  <p className="text-slate-300 text-right mt-1">
                    شما <span className="font-semibold text-white">{getUserColorName()}</span> را انتخاب کردید. 
                    کمترین انتخاب: <span className="font-semibold text-white">{result.leastChosen}</span>.
                  </p>
                </div>
              </div>
              <div className="text-left hidden md:block">
                 <div className="text-sm text-slate-400">انتخاب شما</div>
                 <div className="text-2xl font-mono font-bold">{result.distribution.find(d => d.name === getUserColorName())?.percentage}% <span className="text-sm font-normal text-slate-500">از کل</span></div>
              </div>
            </div>

            {/* Analysis & Chart Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Commentary Section */}
              <div className="lg:col-span-1 space-y-4 order-2 lg:order-1">
                <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 h-full text-right">
                  <h3 className="text-lg font-semibold text-indigo-300 mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"/>
                    تحلیل هوش مصنوعی
                  </h3>
                  <div className="prose prose-invert prose-sm">
                    <p className="text-slate-300 leading-relaxed italic">
                      "{result.commentary}"
                    </p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-800">
                    <div className="flex justify-between items-center text-xs text-slate-500">
                      <span>مجموع بازیکنان</span>
                      <span className="font-mono text-slate-300">{result.totalParticipants}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart Section */}
              <div className="lg:col-span-2 order-1 lg:order-2">
                 <ResultsChart data={result} userChoiceId={getUserColorName()} />
              </div>

            </div>

            {/* Actions */}
            <div className="flex justify-center pt-8 pb-12 gap-4">
               <button
                  onClick={() => {
                     setUserName('');
                     setPhase('onboarding');
                     handleReset();
                  }}
                  className="px-6 py-3 text-slate-400 hover:text-white font-medium transition-colors"
                >
                  تغییر کاربر
                </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-200 transition-colors shadow-lg hover:shadow-xl active:scale-95 duration-200"
              >
                <PlayCircle className="w-5 h-5" />
                دوباره بازی کنید
              </button>
            </div>

          </div>
        )}

        {phase === 'error' && (
          <div className="text-center max-w-md mx-auto p-8 bg-slate-900 rounded-2xl border border-slate-800">
            <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">خطای بازی</h3>
            <p className="text-slate-400 mb-6">{error}</p>
            <button
                onClick={handleReset}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium"
              >
                تلاش مجدد
              </button>
          </div>
        )}

      </main>

      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-3xl opacity-40"></div>
      </div>

    </div>
  );
}