
import React, { useState } from 'react';
import { MenuItem } from '../types';
import { generateSpeech } from '../services/geminiService';
import { playPcmAudio } from '../utils/audio';

interface MenuItemCardProps {
  item: MenuItem;
  onFavorite: (item: MenuItem) => void;
  isFavorite: boolean;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onFavorite, isFavorite }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    const audioData = await generateSpeech(item.nameEn);
    if (audioData) {
      await playPcmAudio(audioData);
    }
    setIsSpeaking(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`${item.nameEn} (${item.nameCn})`);
    alert('已复制到剪贴板');
  };

  return (
    <article className="group bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700/50 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-1">{item.nameEn}</h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{item.nameCn}</p>
          {item.descriptionEn && (
            <p className="text-slate-400 dark:text-slate-500 text-xs mt-2 line-clamp-2">
              {item.descriptionEn}
            </p>
          )}
        </div>
        <button 
          onClick={handleSpeak}
          disabled={isSpeaking}
          className={`shrink-0 size-10 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors ${isSpeaking ? 'opacity-50 animate-pulse' : ''}`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {isSpeaking ? 'graphic_eq' : 'volume_up'}
          </span>
        </button>
      </div>
      <div className="h-px bg-slate-100 dark:bg-slate-700 my-4"></div>
      <div className="flex items-center gap-2">
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">content_copy</span>
          <span>复制</span>
        </button>
        <button 
          onClick={() => onFavorite(item)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors group/fav"
        >
          <span className={`material-symbols-outlined text-[18px] transition-colors ${isFavorite ? 'filled text-red-500' : 'group-hover/fav:text-red-500'}`}>
            {isFavorite ? 'favorite' : 'favorite_border'}
          </span>
          <span>{isFavorite ? '已收藏' : '收藏'}</span>
        </button>
        <div className="ml-auto flex gap-1">
          {item.tags?.map(tag => (
            <span key={tag} className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-[10px] font-medium text-green-700 ring-1 ring-inset ring-green-600/20 dark:bg-green-900/30 dark:text-green-400">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
