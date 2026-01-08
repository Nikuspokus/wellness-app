'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    gender: '',
    age: '',
    cigarettes: '',
    quitDate: '',
  });
  const [history, setHistory] = useState<any[]>([]);
  const [points, setPoints] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:3002/profile');
        const data = await res.json();
        if (data.profile) {
          setProfile(data.profile);
        }
        if (data.history) {
          setHistory(data.history);
        }
        if (data.points !== undefined) {
          setPoints(data.points);
        }
      } catch (error) {
        console.error('Failed to fetch profile', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('http://localhost:3002/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      // Show success feedback
      alert('Profil mis à jour avec succès !');
      alert('Profil enregistré avec succès !');
    } catch (error) {
      console.error('Failed to save profile', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-stone-50 flex items-center justify-center text-stone-500">Chargement...</div>;

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center text-stone-500 hover:text-stone-800 mb-8 font-medium transition-colors"
        >
          &larr; Retour au Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 mb-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-stone-800">Mon Profil 🌿</h1>
            <div className="bg-amber-50 text-amber-700 px-4 py-2 rounded-full font-bold">
              {points} XP
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Genre</label>
              <select
                value={profile.gender}
                onChange={(e) => setProfile({ ...profile, gender: e.target.value })}
                className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-stone-400 outline-none transition-all"
              >
                <option value="">Sélectionner...</option>
                <option value="F">Femme</option>
                <option value="H">Homme</option>
                <option value="O">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Âge</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: e.target.value })}
                className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-stone-400 outline-none transition-all"
                placeholder="Votre âge"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Cigarettes par jour</label>
              <input
                type="number"
                value={profile.cigarettes}
                onChange={(e) => setProfile({ ...profile, cigarettes: e.target.value })}
                className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-stone-400 outline-none transition-all"
                placeholder="Nombre de cigarettes"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-600 mb-2">Date d'arrêt du tabac</label>
              <input
                type="date"
                value={profile.quitDate || ''}
                onChange={(e) => setProfile({ ...profile, quitDate: e.target.value })}
                className="w-full p-3 rounded-xl border border-stone-200 bg-stone-50 text-stone-800 focus:ring-2 focus:ring-stone-400 outline-none transition-all"
              />
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full bg-stone-800 text-white font-bold py-3 rounded-xl hover:bg-stone-700 transition-colors shadow-sm"
            >
              {saving ? 'Enregistrement...' : 'Enregistrer mes informations'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8">
          <h2 className="text-xl font-bold text-stone-800 mb-6">Historique des activités</h2>
          
          {history.length === 0 ? (
            <p className="text-stone-400 text-center py-8">Aucune activité validée pour le moment.</p>
          ) : (
            <div className="space-y-4">
              {history.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-100">
                  <div>
                    <h3 className="font-bold text-stone-800">{item.title}</h3>
                    <p className="text-xs text-stone-500 uppercase tracking-wide">{item.type}</p>
                  </div>
                  <div className="text-emerald-600 font-bold">
                    +{item.points} XP
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
