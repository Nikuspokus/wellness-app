'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const GRID_SIZE = 3;
const TILE_COUNT = GRID_SIZE * GRID_SIZE;

export default function GamePage() {
  const [tiles, setTiles] = useState<number[]>([]);
  const [isSolved, setIsSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  // Initialize and shuffle
  useEffect(() => {
    shuffleTiles();
  }, []);

  const shuffleTiles = () => {
    let newTiles = Array.from({ length: TILE_COUNT }, (_, i) => i);
    // Fisher-Yates shuffle
    for (let i = newTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newTiles[i], newTiles[j]] = [newTiles[j], newTiles[i]];
    }
    
    // Ensure solvability (simplified: just ensure empty tile is at end for now, 
    // real solvability check is complex, so we'll just random swap until solvable or use simple valid moves shuffle)
    // Better approach for solvability: Start solved and make N random valid moves.
    
    let solvedState = Array.from({ length: TILE_COUNT }, (_, i) => i); // 0 to 8. 8 is empty.
    let current = [...solvedState];
    let emptyIdx = TILE_COUNT - 1;
    let previousIdx = -1;

    for (let i = 0; i < 100; i++) {
      const neighbors = getNeighbors(emptyIdx);
      // Avoid undoing immediately
      const validNeighbors = neighbors.filter(n => n !== previousIdx);
      const randomNeighbor = validNeighbors[Math.floor(Math.random() * validNeighbors.length)];
      
      [current[emptyIdx], current[randomNeighbor]] = [current[randomNeighbor], current[emptyIdx]];
      previousIdx = emptyIdx;
      emptyIdx = randomNeighbor;
    }
    
    setTiles(current);
    setIsSolved(false);
    setMoves(0);
  };

  const getNeighbors = (index: number) => {
    const neighbors = [];
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;

    if (row > 0) neighbors.push(index - GRID_SIZE); // Up
    if (row < GRID_SIZE - 1) neighbors.push(index + GRID_SIZE); // Down
    if (col > 0) neighbors.push(index - 1); // Left
    if (col < GRID_SIZE - 1) neighbors.push(index + 1); // Right

    return neighbors;
  };

  const handleTileClick = (index: number) => {
    if (isSolved) return;

    const emptyIndex = tiles.indexOf(TILE_COUNT - 1); // Assuming last ID is empty
    const neighbors = getNeighbors(emptyIndex);

    if (neighbors.includes(index)) {
      const newTiles = [...tiles];
      [newTiles[emptyIndex], newTiles[index]] = [newTiles[index], newTiles[emptyIndex]];
      setTiles(newTiles);
      setMoves(moves + 1);
      checkWin(newTiles);
    }
  };

  const checkWin = (currentTiles: number[]) => {
    const isWin = currentTiles.every((val, index) => val === index);
    if (isWin) {
      setIsSolved(true);
      // Optional: Add XP here
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-8">
          <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors">
            ← Retour
          </Link>
          <h1 className="text-2xl font-bold text-stone-800">Pause Détente 🧩</h1>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center">
          <p className="text-stone-600 mb-6">
            Reconstituez l'image pour un moment de calme.
            <br />
            <span className="text-sm text-stone-400">Coups : {moves}</span>
          </p>

          <div 
            className="grid gap-1 bg-stone-200 p-1 rounded-lg mx-auto mb-6 relative"
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
              width: '300px',
              height: '300px'
            }}
          >
            {tiles.map((tileId, index) => {
              const isEmpty = tileId === TILE_COUNT - 1;
              
              // Calculate position in the original image
              const originalRow = Math.floor(tileId / GRID_SIZE);
              const originalCol = tileId % GRID_SIZE;
              
              return (
                <div
                  key={index}
                  onClick={() => handleTileClick(index)}
                  className={`
                    relative w-full h-full rounded-md overflow-hidden transition-all duration-200
                    ${isEmpty ? 'invisible' : 'cursor-pointer hover:opacity-90'}
                  `}
                  style={{
                    height: `${300 / GRID_SIZE - 4}px` // Approx adjustment for gap
                  }}
                >
                  {!isEmpty && (
                    <div 
                      className="w-[300px] h-[300px] absolute"
                      style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop)', // Nice beach/nature image
                        backgroundSize: '300px 300px',
                        backgroundPosition: `-${originalCol * (300/GRID_SIZE)}px -${originalRow * (300/GRID_SIZE)}px`,
                        top: 0,
                        left: 0
                      }}
                    />
                  )}
                </div>
              );
            })}
            
            {isSolved && (
               <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-lg z-10 animate-in fade-in">
                 <div className="text-center">
                   <div className="text-4xl mb-2">🎉</div>
                   <h3 className="text-xl font-bold text-stone-800 mb-1">Magnifique !</h3>
                   <p className="text-stone-500 text-sm">Vous avez retrouvé l'harmonie.</p>
                   <button 
                     onClick={shuffleTiles}
                     className="mt-4 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                   >
                     Rejouer
                   </button>
                 </div>
               </div>
            )}
          </div>

          <button
            onClick={shuffleTiles}
            className="text-sm text-stone-400 hover:text-stone-600 underline"
          >
            Mélanger à nouveau
          </button>
        </div>
      </div>
    </div>
  );
}
