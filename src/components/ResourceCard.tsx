import React from 'react';
import Link from 'next/link';

interface ResourceCardProps {
  title: string;
  type: 'PODCAST' | 'ARTICLE' | 'VIDEO' | 'EXERCISE';
  category: 'SMOKE' | 'EAT' | 'MOVE';
  url: string;
  duration?: number;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  type,
  category,
  url,
  duration,
}) => {
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2]) ? match[2] : null;
  };

  const isVideo = type === 'VIDEO';
  const videoId = isVideo ? getYouTubeId(url) : null;
  const thumbnailUrl = videoId 
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` 
    : null;

  const href = isVideo && videoId 
    ? `/video/${videoId}?title=${encodeURIComponent(title)}` 
    : url;

  return (
    <div className="bg-white border border-stone-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group hover:-translate-y-1 flex flex-col h-full">
      {/* Thumbnail Section */}
      <div className="h-40 w-full bg-stone-100 relative overflow-hidden">
        {thumbnailUrl ? (
          <img 
            src={thumbnailUrl} 
            alt={title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className={`w-full h-full flex items-center justify-center ${
            category === 'SMOKE' ? 'bg-emerald-50' :
            category === 'EAT' ? 'bg-orange-50' :
            'bg-sky-50'
          }`}>
            <span className="text-4xl">
              {category === 'SMOKE' ? '🌬️' : category === 'EAT' ? '🍎' : '🏃'}
            </span>
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-stone-600 shadow-sm">
          {type}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide ${
              category === 'SMOKE' ? 'bg-emerald-100 text-emerald-700' :
              category === 'EAT' ? 'bg-orange-100 text-orange-700' :
              'bg-sky-100 text-sky-700'
            }`}
          >
            {category === 'SMOKE' ? 'Respiration' : category === 'EAT' ? 'Nutrition' : 'Mouvement'}
          </span>
        </div>
        
        <h3 className="text-lg font-bold mb-3 text-stone-800 group-hover:text-stone-600 transition-colors line-clamp-2">{title}</h3>
        
        {duration && (
          <p className="text-sm text-stone-500 mb-4 flex items-center gap-2">
            <svg className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            {duration} min
          </p>
        )}
        
        <div className="mt-auto pt-4 border-t border-stone-50">
          {isVideo && videoId ? (
            <Link
              href={href}
              className="inline-flex items-center text-stone-600 hover:text-stone-900 font-medium text-sm transition-colors group-hover:underline decoration-stone-300 underline-offset-4"
            >
              Regarder la vidéo &rarr;
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-stone-600 hover:text-stone-900 font-medium text-sm transition-colors group-hover:underline decoration-stone-300 underline-offset-4"
            >
              Voir la ressource &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
