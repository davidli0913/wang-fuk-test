import React from 'react';
import { BUILDINGS } from '../constants';
import { BuildingData, FireLevel } from '../types';

interface BuildingMapProps {
  buildingStates: Record<string, FireLevel>;
}

const getBuildingColor = (level: FireLevel) => {
  switch (level) {
    case FireLevel.Normal: return 'fill-emerald-600 stroke-emerald-400';
    case FireLevel.Warning: return 'fill-yellow-500 stroke-yellow-300 animate-pulse';
    case FireLevel.Burning: return 'fill-orange-500 stroke-orange-300 animate-fire';
    case FireLevel.Severe: return 'fill-red-600 stroke-red-400 animate-fire';
    case FireLevel.Critical: return 'fill-gray-800 stroke-red-500 animate-fire';
    default: return 'fill-emerald-600';
  }
};

const getSmokeOpacity = (level: FireLevel) => {
    if (level >= FireLevel.Severe) return 0.8;
    if (level >= FireLevel.Burning) return 0.5;
    if (level >= FireLevel.Warning) return 0.2;
    return 0;
}

export const BuildingMap: React.FC<BuildingMapProps> = ({ buildingStates }) => {
  return (
    <div className="relative w-full h-full bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
      {/* Background Texture/Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <svg viewBox="0 0 800 600" className="w-full h-full">
        {/* Context: Ground/Park areas */}
        <path d="M 100 100 Q 400 50 700 100 T 700 500 Q 400 550 100 500 T 100 100" fill="#1e293b" />
        
        {BUILDINGS.map((b) => {
          const level = buildingStates[b.id] || FireLevel.Normal;
          const colorClass = getBuildingColor(level);
          const smokeOpacity = getSmokeOpacity(level);

          return (
            <g key={b.id} transform={`translate(${b.x}, ${b.y}) rotate(${b.rotation})`}>
              {/* Building Shadow */}
              <rect
                x={-b.width / 2 + 5}
                y={-b.height / 2 + 5}
                width={b.width}
                height={b.height}
                fill="rgba(0,0,0,0.5)"
                rx="4"
              />
              {/* Building Body */}
              <rect
                x={-b.width / 2}
                y={-b.height / 2}
                width={b.width}
                height={b.height}
                className={`transition-colors duration-1000 ${colorClass} stroke-2`}
                rx="4"
              />
              {/* Building Label */}
              <text
                x="0"
                y="0"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[10px] font-bold fill-white pointer-events-none select-none drop-shadow-md"
                transform={`rotate(${-b.rotation})`} // Counter-rotate text
              >
                {b.name.split('(')[0]}
              </text>
              
              {/* Smoke Effect (Simple Circles) */}
              {smokeOpacity > 0 && (
                 <g className="animate-pulse" style={{ opacity: smokeOpacity }}>
                    <circle cx="0" cy="-40" r="15" fill="gray" filter="blur(5px)" />
                    <circle cx="20" cy="-60" r="20" fill="gray" filter="blur(8px)" />
                    <circle cx="-20" cy="-50" r="18" fill="#333" filter="blur(6px)" />
                 </g>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(20, 520)">
            <rect x="0" y="0" width="140" height="70" rx="5" fill="rgba(0,0,0,0.6)" />
            <circle cx="15" cy="15" r="5" className="fill-emerald-500" />
            <text x="30" y="20" fill="white" fontSize="12">正常 (Normal)</text>

            <circle cx="15" cy="35" r="5" className="fill-orange-500" />
            <text x="30" y="40" fill="white" fontSize="12">起火 (Burning)</text>

            <circle cx="15" cy="55" r="5" className="fill-red-600" />
            <text x="30" y="60" fill="white" fontSize="12">嚴重 (Severe)</text>
        </g>
      </svg>
    </div>
  );
};
