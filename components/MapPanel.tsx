
import React, { useState, useRef, useEffect } from 'react';
import { useDrawAOI } from '../hooks/useDrawAOI';
import { AOI, Point } from '../types';

interface MapPanelProps {
  aoi: AOI | null;
  onAoiUpdate: (aoi: AOI) => void;
  isAnalyzing: boolean;
}

export const MapPanel: React.FC<MapPanelProps> = ({ aoi, onAoiUpdate, isAnalyzing }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<'before' | 'after'>('after');
  
  const { points, handleMouseDown, isDrawing } = useDrawAOI(containerRef, onAoiUpdate);

  const currentPoints = aoi || points;

  const imageUrl = view === 'before' 
    ? 'https://picsum.photos/seed/before/1200/800' 
    : 'https://picsum.photos/seed/after/1200/800';

  return (
    <div className="bg-secondary rounded-lg shadow-lg p-4 animate-fade-in flex flex-col h-[400px] md:h-[500px] lg:h-[600px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-light">Area of Interest (AOI)</h2>
        <div className="flex items-center bg-primary p-1 rounded-lg">
          <button
            onClick={() => setView('before')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${view === 'before' ? 'bg-highlight text-primary font-semibold' : 'text-accent'}`}
          >
            Before
          </button>
          <button
            onClick={() => setView('after')}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${view === 'after' ? 'bg-highlight text-primary font-semibold' : 'text-accent'}`}
          >
            After
          </button>
        </div>
      </div>

      <div ref={containerRef} className="flex-grow w-full h-full relative overflow-hidden rounded-md cursor-crosshair" onMouseDown={handleMouseDown}>
        <img src={imageUrl} alt={`Satellite view ${view}`} className="w-full h-full object-cover select-none" draggable="false" />
        
        {isAnalyzing && (
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex flex-col justify-center items-center z-20">
              <div className="w-16 h-16 border-4 border-highlight border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-lg font-semibold text-light animate-pulse">Analyzing Changes...</p>
              <div className="absolute top-0 left-0 w-full h-1.5 bg-highlight/70 shadow-[0_0_10px_theme(colors.highlight)] animate-scan"></div>
            </div>
        )}
        
        {!isAnalyzing && !aoi && (
            <div className="absolute inset-0 bg-black/60 flex justify-center items-center pointer-events-none z-10">
                <p className="text-xl text-accent font-semibold animate-pulse-slow">Click and drag to define an Area of Interest</p>
            </div>
        )}

        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-10">
          {currentPoints.length > 1 && (
            <polygon
              points={currentPoints.map(p => `${p.x},${p.y}`).join(' ')}
              className="fill-highlight/20 stroke-highlight stroke-2"
            />
          )}
          {isDrawing && currentPoints.length > 0 && (
             <circle cx={currentPoints[0].x} cy={currentPoints[0].y} r="5" className="fill-white" />
          )}
        </svg>
      </div>
    </div>
  );
};
