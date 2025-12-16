import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, AlertTriangle, Flame } from 'lucide-react';
import { BuildingMap } from './components/BuildingMap';
import { BUILDINGS, SIMULATION_EVENTS, TOTAL_DURATION_MINUTES, START_TIME_HOUR, START_TIME_MINUTE } from './constants';
import { FireLevel } from './types';

const App: React.FC = () => {
  const [currentMinute, setCurrentMinute] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Time formatting
  const formattedTime = useMemo(() => {
    const totalMinutes = START_TIME_MINUTE + currentMinute;
    const hours = (START_TIME_HOUR + Math.floor(totalMinutes / 60)) % 24;
    const mins = totalMinutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }, [currentMinute]);

  // Determine state of buildings based on current time
  const currentBuildingStates = useMemo(() => {
    let states: Record<string, FireLevel> = {};
    
    // Iterate through all events up to current time
    SIMULATION_EVENTS.forEach(event => {
      if (currentMinute >= event.minute) {
        states = { ...states, ...event.affectedBuildings };
      }
    });
    
    // Ensure all buildings have a state (default Normal)
    BUILDINGS.forEach(b => {
      if (!states[b.id]) {
        states[b.id] = FireLevel.Normal;
      }
    });

    return states;
  }, [currentMinute]);

  // Determine current active log message
  const currentLog = useMemo(() => {
    // Find the latest event that has happened
    const reversedEvents = [...SIMULATION_EVENTS].reverse();
    const latestEvent = reversedEvents.find(e => currentMinute >= e.minute);
    return latestEvent ? latestEvent.description : "等待開始...";
  }, [currentMinute]);

  // Animation Loop
  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentMinute(prev => {
          if (prev >= TOTAL_DURATION_MINUTES) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentMinute(0);
  };

  const handleTogglePlay = () => {
    if (currentMinute >= TOTAL_DURATION_MINUTES) {
        setCurrentMinute(0);
    }
    setIsPlaying(!isPlaying);
  };

  const progressPercentage = (currentMinute / TOTAL_DURATION_MINUTES) * 100;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 md:p-8 flex flex-col gap-6 font-sans">
      
      {/* Header / News Ticker Style */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3 text-red-500">
            <Flame className="w-8 h-8 animate-pulse" />
            突發新聞：大埔宏福苑火警模擬
          </h1>
          <p className="text-gray-400 mt-2 max-w-2xl text-sm leading-relaxed">
            「共有近2000個單位的大埔居屋宏福苑昨日發生五級火警。火警發生於昨午2時51分，最先起火為宏昌閣，再蔓延至旁邊的宏泰閣及宏建閣，最後蔓延共6廈，只有宏志閣未受嚴重波及。」
          </p>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-5xl font-mono font-black text-white tracking-widest bg-gray-900 px-4 py-2 rounded-lg border border-gray-800 shadow-inner">
            {formattedTime}
          </div>
          <span className="text-xs text-red-400 font-bold uppercase tracking-wider mt-1 animate-pulse">Live Simulation</span>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Map */}
        <div className="lg:col-span-2 h-[400px] md:h-[600px] flex flex-col">
           <BuildingMap buildingStates={currentBuildingStates} />
        </div>

        {/* Right Col: Controls & Feed */}
        <div className="flex flex-col gap-4">
          
          {/* Controls Card */}
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-xl">
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-lg font-semibold text-gray-200">控制台</h2>
               <span className="text-xs px-2 py-1 bg-gray-800 rounded text-gray-400">T + {currentMinute} mins</span>
            </div>

            {/* Timeline Slider */}
            <div className="mb-6 relative">
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-500 to-red-600 transition-all duration-300 ease-linear"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <input 
                type="range" 
                min="0" 
                max={TOTAL_DURATION_MINUTES} 
                value={currentMinute} 
                onChange={(e) => {
                    setIsPlaying(false);
                    setCurrentMinute(Number(e.target.value));
                }}
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
              />
            </div>

            <div className="flex gap-3">
              <button 
                onClick={handleTogglePlay}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold transition-all ${isPlaying ? 'bg-amber-500 hover:bg-amber-600 text-black' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
              >
                {isPlaying ? <><Pause size={20} /> 暫停</> : <><Play size={20} /> 開始模擬</>}
              </button>
              
              <button 
                onClick={handleReset}
                className="px-4 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg text-gray-300 transition-colors"
                title="重置"
              >
                <RotateCcw size={20} />
              </button>
            </div>
            
             <div className="mt-4 flex items-center gap-2 text-sm text-gray-400">
                <span>播放速度:</span>
                {[1, 2, 5].map(s => (
                    <button 
                        key={s}
                        onClick={() => setSpeed(s)}
                        className={`px-2 py-1 rounded ${speed === s ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700'}`}
                    >
                        x{s}
                    </button>
                ))}
             </div>
          </div>

          {/* Status Feed */}
          <div className="flex-1 bg-gray-900 rounded-xl p-6 border border-gray-800 shadow-xl overflow-y-auto">
             <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                <AlertTriangle className="text-yellow-500" size={18} />
                實時狀況
             </h2>
             
             <div className="p-4 bg-red-900/20 border-l-4 border-red-500 rounded-r-lg">
                <p className="text-red-100 font-medium text-lg leading-relaxed">
                   {currentLog}
                </p>
             </div>

             <div className="mt-6 space-y-3">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">建築物狀況列表</h3>
                {BUILDINGS.map(b => {
                    const status = currentBuildingStates[b.id] || FireLevel.Normal;
                    let statusText = '正常';
                    let statusColor = 'text-emerald-500';
                    if (status >= FireLevel.Critical) { statusText = '極嚴重 (Critical)'; statusColor = 'text-gray-100 bg-red-600 px-2 rounded'; }
                    else if (status >= FireLevel.Severe) { statusText = '嚴重 (Severe)'; statusColor = 'text-red-500'; }
                    else if (status >= FireLevel.Burning) { statusText = '起火 (Burning)'; statusColor = 'text-orange-500'; }
                    else if (status >= FireLevel.Warning) { statusText = '受波及 (Warning)'; statusColor = 'text-yellow-500'; }

                    return (
                        <div key={b.id} className="flex justify-between items-center py-2 border-b border-gray-800 last:border-0">
                            <span className="text-gray-300">{b.name}</span>
                            <span className={`text-sm font-mono ${statusColor}`}>{statusText}</span>
                        </div>
                    )
                })}
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
