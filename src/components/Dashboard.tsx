'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import ResourceCard from './ResourceCard';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ALL' | 'SMOKE' | 'EAT' | 'MOVE'>('ALL');
  const [resources, setResources] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [points, setPoints] = useState(0);
  const [stats, setStats] = useState({
    daysSmokeFree: 0,
    moneySaved: 0,
    nutritionScore: 0,
    movementMinutes: 0
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await fetch('http://localhost:3002/profile');
        const data = await res.json();
        
        // Calculate Stats
        let days = 0;
        let saved = 0;
        if (data.profile?.quitDate) {
          const start = new Date(data.profile.quitDate).getTime();
          const now = new Date().getTime();
          days = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
          // Assume pack price 10€, 20 cigs/pack.
          const cigsPerDay = parseInt(data.profile.cigarettes) || 0;
          saved = Math.floor(days * (cigsPerDay / 20) * 12); // Approx 12€/pack
        }

        const nutritionCount = data.history?.filter((h: any) => h.category === 'EAT').length || 0;
        const movementMins = data.history?.filter((h: any) => h.category === 'MOVE')
          .reduce((acc: number, curr: any) => acc + (curr.duration || 0), 0) || 0;

        setStats({
          daysSmokeFree: days,
          moneySaved: saved,
          nutritionScore: nutritionCount,
          movementMinutes: movementMins
        });
        setPoints(data.points || 0);
      } catch (error) {
        console.error('Failed to fetch user data', error);
      }
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const categoryToFetch = activeTab === 'ALL' ? 'SMOKE' : activeTab;
        const response = await fetch(`/api/resources?category=${categoryToFetch}`);
        const data = await response.json();

        if (data.resources) {
          setResources(data.resources);
        }
      } catch (error) {
        console.error('Error fetching resources:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [activeTab]);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2 tracking-tight">
            Bonjour, Nicolas <span className="text-2xl">🌿</span>
          </h1>
          <p className="text-stone-500 font-medium">Votre espace de sérénité et de progression.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Link href="/game">
            <div className="bg-white border border-stone-200 rounded-full w-12 h-12 flex items-center justify-center shadow-sm hover:shadow-md transition-shadow cursor-pointer group" title="Pause Détente">
              <span className="text-xl group-hover:scale-110 transition-transform">🧩</span>
            </div>
          </Link>

          {/* Points Badge */}
          <Link href="/profile">
          <div className="bg-white border border-stone-200 rounded-full px-6 py-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="bg-amber-100 rounded-full p-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-stone-400 uppercase font-bold tracking-wider">Harmonie</span>
              <span className="text-xl font-bold text-stone-700">{points} XP</span>
            </div>
          </div>
          </Link>
        </div>
      </header>

      {/* Progress Overview */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[
          { label: 'Jours sans tabac', value: stats.daysSmokeFree.toString(), sub: `${stats.moneySaved}€ Économisés`, bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-100' },
          { label: 'Nutrition', value: `${stats.nutritionScore}`, sub: 'Articles lus', bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-100' },
          { label: 'Mouvement', value: `${stats.movementMinutes}`, sub: 'Minutes actives', bg: 'bg-sky-50', text: 'text-sky-800', border: 'border-sky-100' },
        ].map((stat, index) => (
          <div key={index} className={`${stat.bg} border ${stat.border} rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300`}>
            <h3 className={`${stat.text} opacity-80 text-sm font-medium uppercase tracking-wide mb-2`}>{stat.label}</h3>
            <div className={`text-4xl font-bold ${stat.text}`}>
              {stat.value}
            </div>
            <p className={`${stat.text} opacity-60 text-sm mt-2`}>{stat.sub}</p>
          </div>
        ))}
      </section>

      {/* Resources Section */}
      <section>
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-stone-700 mb-4 md:mb-0">Inspirations</h2>
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-xl border border-stone-100 shadow-sm">
            {(['ALL', 'SMOKE', 'EAT', 'MOVE'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-stone-800 text-white shadow-md'
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                }`}
              >
                {tab === 'ALL' ? 'Tout' : tab === 'SMOKE' ? 'Respiration' : tab === 'EAT' ? 'Nutrition' : 'Mouvement'}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-600 mx-auto mb-4"></div>
              <p className="text-stone-500">Chargement des inspirations...</p>
            </div>
          ) : resources.length > 0 ? (
            resources.map((resource) => (
              <ResourceCard key={resource.id} {...resource} />
            ))
          ) : (
            <p className="col-span-full text-center text-blue-200 py-10">
              Aucune ressource trouvée pour cette catégorie.
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
