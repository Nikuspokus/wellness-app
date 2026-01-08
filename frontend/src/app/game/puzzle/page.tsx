'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PuzzlePage() {
  const [gridSize, setGridSize] = useState(3);
  const [tiles, setTiles] = useState<number[]>([]);
  const [isSolved, setIsSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  const tileCount = gridSize * gridSize;

  // Initialize and shuffle when gridSize changes
  useEffect(() => {
    shuffleTiles();
  }, [gridSize]);

  const shuffleTiles = () => {
    let solvedState = Array.from({ length: tileCount }, (_, i) => i);
    let current = [...solvedState];
    let emptyIdx = tileCount - 1;
    let previousIdx = -1;

    // Make more random moves for higher difficulty
    const shuffleMoves = gridSize * 50;

    for (let i = 0; i < shuffleMoves; i++) {
      const neighbors = getNeighbors(emptyIdx, gridSize);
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

  const getNeighbors = (index: number, size: number) => {
    const neighbors = [];
    const row = Math.floor(index / size);
    const col = index % size;

    if (row > 0) neighbors.push(index - size); // Up
    if (row < size - 1) neighbors.push(index + size); // Down
    if (col > 0) neighbors.push(index - 1); // Left
    if (col < size - 1) neighbors.push(index + 1); // Right

    return neighbors;
  };

  const handleTileClick = (index: number) => {
    if (isSolved) return;

    const emptyIndex = tiles.indexOf(tileCount - 1);
    const neighbors = getNeighbors(emptyIndex, gridSize);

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
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-8">
          <Link href="/game" className="text-stone-500 hover:text-stone-800 transition-colors">
            ← Retour
          </Link>
          <h1 className="text-2xl font-bold text-stone-800">Puzzle Zen 🧩</h1>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center">
          
          {/* Difficulty Selector */}
          <div className="flex justify-center gap-2 mb-6">
            {[3, 4, 5].map(size => (
              <button
                key={size}
                onClick={() => setGridSize(size)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  gridSize === size 
                    ? 'bg-stone-800 text-white shadow-md' 
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {size === 3 ? 'Facile' : size === 4 ? 'Moyen' : 'Difficile'}
              </button>
            ))}
          </div>

          <p className="text-stone-600 mb-6">
            Reconstituez l'image.
            <br />
            <span className="text-sm text-stone-400">Coups : {moves}</span>
          </p>

          <div 
            className="grid gap-1 bg-stone-200 p-1 rounded-lg mx-auto mb-6 relative"
            style={{ 
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              width: '300px',
              height: '300px'
            }}
          >
            {tiles.map((tileId, index) => {
              const isEmpty = tileId === tileCount - 1;
              
              const originalRow = Math.floor(tileId / gridSize);
              const originalCol = tileId % gridSize;
              
              return (
                <div
                  key={index}
                  onClick={() => handleTileClick(index)}
                  className={`
                    relative w-full h-full rounded-md overflow-hidden transition-all duration-200
                    ${isEmpty ? 'invisible' : 'cursor-pointer hover:opacity-90'}
                  `}
                  style={{
                    height: `${300 / gridSize - 4}px`
                  }}
                >
                  {!isEmpty && (
                    <div 
                      className="w-[300px] h-[300px] absolute"
                      style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=600&auto=format&fit=crop)',
                        backgroundSize: '300px 300px',
                        backgroundPosition: `-${originalCol * (300/gridSize)}px -${originalRow * (300/gridSize)}px`,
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
