
import React from 'react';
import { ScanRecord } from '../types';

interface HistoryCardProps {
  record: ScanRecord;
  onClick: (record: ScanRecord) => void;
}

export const HistoryCard: React.FC<HistoryCardProps> = ({ record, onClick }) => {
  const isToday = new Date(record.timestamp).toDateString() === new Date().toDateString();
  
  return (
    <div 
      className="flex-none snap-start w-[140px] group cursor-pointer"
      onClick={() => onClick(record)}
    >
      <div className="w-full aspect-[3/4] rounded-lg overflow-hidden relative mb-2 bg-slate-200 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
        <div 
          className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300" 
          style={{ backgroundImage: `url("${record.imageUrl}")` }}
        />
        <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded">
          {isToday ? '今天' : '昨天'}
        </div>
      </div>
      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{record.restaurantName}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{record.category}</p>
    </div>
  );
};
