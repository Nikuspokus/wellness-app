'use client';

import React from 'react';
import Link from 'next/link';

export default function GameHubPage() {
  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-8">
          <Link href="/" className="text-stone-500 hover:text-stone-800 transition-colors">
            ← Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-stone-800">Espace Détente 🍃</h1>
        </div>

        <div className="grid gap-4">
          <Link href="/game/puzzle">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
              <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🧩
              </div>
              <div>
                <h3 className="font-bold text-stone-800 text-lg">Puzzle Zen</h3>
                <p className="text-stone-500 text-sm">Reconstituez l'image pour vous apaiser.</p>
              </div>
            </div>
          </Link>

          <Link href="/game/memory">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-all cursor-pointer flex items-center gap-4 group">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                🧠
              </div>
              <div>
                <h3 className="font-bold text-stone-800 text-lg">Mémoire Zen</h3>
                <p className="text-stone-500 text-sm">Exercez votre esprit en douceur.</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
