'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ARTICLES } from '@/data/articles';

interface ArticlePageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const [article, setArticle] = useState<any>(null);
  const [completed, setCompleted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadArticle = async () => {
      const { id } = await params;
      const foundArticle = ARTICLES[id as keyof typeof ARTICLES];
      setArticle(foundArticle);
    };
    loadArticle();
  }, [params]);

  const handleComplete = async () => {
    try {
      await fetch('http://localhost:3002/activity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          type: 'ARTICLE',
          points: 10
        }),
      });
      setCompleted(true);
      
      setTimeout(() => {
        router.push('/');
      }, 1500);
    } catch (error) {
      console.error('Failed to add points', error);
    }
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center justify-center text-stone-500">
        <h1 className="text-2xl font-bold mb-4">Chargement...</h1>
        <Link href="/" className="text-stone-400 hover:text-stone-600">
          Retour au Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-6 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center text-stone-500 hover:text-stone-800 mb-6 font-medium transition-colors"
        >
          &larr; Retour au Dashboard
        </Link>
        
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-8">{article.title}</h1>
          <div 
            className="prose prose-stone prose-lg max-w-none text-stone-600 mb-10"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="flex justify-center pt-8 border-t border-stone-100">
            <button
              onClick={handleComplete}
              disabled={completed}
              className={`px-8 py-3 rounded-xl font-bold text-lg shadow-sm transform transition-all duration-300 ${
                completed
                  ? 'bg-emerald-100 text-emerald-700 cursor-default'
                  : 'bg-stone-800 text-white hover:bg-stone-700 hover:shadow-md hover:-translate-y-1'
              }`}
            >
              {completed ? '🎉 Sagesse acquise (+10 XP)' : 'J\'ai lu cet article'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
