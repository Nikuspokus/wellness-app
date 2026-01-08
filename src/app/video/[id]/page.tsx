'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface VideoPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    title?: string;
  }>;
}

export default function VideoPage({ params, searchParams }: VideoPageProps) {
  const [id, setId] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [completed, setCompleted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unwrapParams = async () => {
      const resolvedParams = await params;
      const resolvedSearchParams = await searchParams;
      setId(resolvedParams.id);
      setTitle(resolvedSearchParams.title || '');
    };
    unwrapParams();
  }, [params, searchParams]);

  const handleComplete = async () => {
    try {
      await fetch('http://localhost:3002/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title || 'Vidéo Exercice',
          type: 'VIDEO',
          points: 20
        }),
      });
      setCompleted(true);
      
      // Optional: Add a small delay before redirecting
      setTimeout(() => {
        router.push('/');
      }, 1500);
    } catch (error) {
      console.error('Failed to add points', error);
    }
  };

  if (!id) return <div className="min-h-screen bg-stone-50 flex items-center justify-center text-stone-500">Chargement...</div>;

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center text-stone-500 hover:text-stone-800 mb-6 font-medium transition-colors"
        >
          &larr; Retour au Dashboard
        </Link>
        
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden mb-8">
          <div className="aspect-video w-full">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${id}`}
              title={title || 'YouTube video player'}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
          
          <div className="p-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold text-stone-800 mb-2">
                {title ? decodeURIComponent(title) : 'Vidéo Exercice'}
              </h1>
              <p className="text-stone-500">
                Regardez cette vidéo attentivement pour bien maîtriser la technique.
              </p>
            </div>

            <button
              onClick={handleComplete}
              disabled={completed}
              className={`px-8 py-3 rounded-xl font-bold text-lg shadow-sm transform transition-all duration-300 ${
                completed
                  ? 'bg-emerald-100 text-emerald-700 cursor-default'
                  : 'bg-stone-800 text-white hover:bg-stone-700 hover:shadow-md hover:-translate-y-1'
              }`}
            >
              {completed ? '🎉 Sérenité gagnée (+20 XP)' : 'Terminer la séance'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
