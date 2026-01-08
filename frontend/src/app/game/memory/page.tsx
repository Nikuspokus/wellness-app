'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const ICONS = ['🌿', '🍎', '🧘', '💧', '🌞', '🌙', '⭐', '☁️'];

interface Card {
  id: number;
  icon: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const shuffledIcons = [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledIcons);
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      checkForMatch(newFlipped, newCards);
    }
  };

  const checkForMatch = (flipped: number[], currentCards: Card[]) => {
    const [first, second] = flipped;
    if (currentCards[first].icon === currentCards[second].icon) {
      currentCards[first].isMatched = true;
      currentCards[second].isMatched = true;
      setCards(currentCards);
      setFlippedCards([]);
      
      if (currentCards.every(card => card.isMatched)) {
        setIsWon(true);
      }
    } else {
      setTimeout(() => {
        const resetCards = [...currentCards];
        resetCards[first].isFlipped = false;
        resetCards[second].isFlipped = false;
        setCards(resetCards);
        setFlippedCards([]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-8">
          <Link href="/game" className="text-stone-500 hover:text-stone-800 transition-colors">
            ← Retour
          </Link>
          <h1 className="text-2xl font-bold text-stone-800">Mémoire Zen 🧠</h1>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center relative">
          <p className="text-stone-600 mb-6">
            Trouvez les paires.
            <br />
            <span className="text-sm text-stone-400">Coups : {moves}</span>
          </p>

          <div className="grid grid-cols-4 gap-3 mx-auto mb-6" style={{ maxWidth: '320px' }}>
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                className={`
                  aspect-square rounded-xl flex items-center justify-center text-3xl cursor-pointer transition-all duration-300 transform
                  ${card.isFlipped || card.isMatched 
                    ? 'bg-emerald-100 rotate-y-180' 
                    : 'bg-stone-200 hover:bg-stone-300'}
                `}
              >
                {(card.isFlipped || card.isMatched) ? card.icon : ''}
              </div>
            ))}
          </div>

          {isWon && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-2xl z-10 animate-in fade-in">
              <div className="text-center">
                <div className="text-4xl mb-2">🌟</div>
                <h3 className="text-xl font-bold text-stone-800 mb-1">Mémoire Excellente !</h3>
                <p className="text-stone-500 text-sm mb-4">Vous avez trouvé toutes les paires.</p>
                <button 
                  onClick={initializeGame}
                  className="px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  Rejouer
                </button>
              </div>
            </div>
          )}

          <button
            onClick={initializeGame}
            className="text-sm text-stone-400 hover:text-stone-600 underline"
          >
            Recommencer
          </button>
        </div>
      </div>
    </div>
  );
}
