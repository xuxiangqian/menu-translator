
import React, { useState, useEffect, useRef } from 'react';
import { AppState, AppView, MenuItem, ScanRecord } from './types';
import { HistoryCard } from './components/HistoryCard';
import { MenuItemCard } from './components/MenuItemCard';
import { translateMenuImage } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    view: 'HOME',
    history: [
      {
        id: 'h1',
        timestamp: Date.now(),
        restaurantName: '四川小馆',
        category: '辣味面食菜单',
        imageUrl: 'https://picsum.photos/seed/noodle/400/600',
        items: []
      },
      {
        id: 'h2',
        timestamp: Date.now() - 86400000,
        restaurantName: '点心皇宫',
        category: '午市特惠',
        imageUrl: 'https://picsum.photos/seed/dimsum/400/600',
        items: []
      }
    ],
    favorites: []
  });

  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = (reader.result as string).split(',')[1];
      const translatedItems = await translateMenuImage(
        base64String,
        file.type || 'image/jpeg'
      );
      
      const newRecord: ScanRecord = {
        id: `scan-${Date.now()}`,
        timestamp: Date.now(),
        restaurantName: '新扫描菜单',
        category: '自动识别',
        imageUrl: reader.result as string,
        items: translatedItems
      };

      setState(prev => ({
        ...prev,
        currentScan: newRecord,
        view: 'RESULT',
        history: [newRecord, ...prev.history]
      }));
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  };

  const toggleFavorite = (item: MenuItem) => {
    setState(prev => {
      const isFav = prev.favorites.some(f => f.id === item.id);
      if (isFav) {
        return { ...prev, favorites: prev.favorites.filter(f => f.id !== item.id) };
      } else {
        return { ...prev, favorites: [...prev.favorites, item] };
      }
    });
  };

  const renderHome = () => (
    <div className="flex-1 flex flex-col items-center w-full max-w-md mx-auto px-6 pt-8 pb-24">
      {/* Hero Illustration */}
      <div className="w-full aspect-[4/3] max-w-[320px] mb-8 relative rounded-2xl overflow-hidden shadow-sm bg-white dark:bg-slate-800">
        <div 
          className="w-full h-full bg-center bg-cover opacity-80" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background-light dark:from-background-dark via-transparent to-transparent opacity-60"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2/3 h-2/3 border-2 border-primary/50 rounded-lg relative">
              <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-primary -mt-1 -ml-1 rounded-tl-sm"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-primary -mt-1 -mr-1 rounded-tr-sm"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-primary -mb-1 -ml-1 rounded-bl-sm"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-primary -mb-1 -mr-1 rounded-br-sm"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold leading-tight mb-3 text-slate-900 dark:text-white">即刻翻译中文菜单</h2>
        <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed max-w-[280px] mx-auto">
          将镜头对准菜单或上传照片，即可获得精准的英文翻译。
        </p>
      </div>

      <div className="w-full flex flex-col gap-4 mb-10">
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-14 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl flex items-center justify-center gap-3 font-bold text-lg shadow-lg shadow-blue-500/20 transition-all transform active:scale-[0.98]"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>photo_camera</span>
          立即拍照
        </button>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="w-full h-14 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl flex items-center justify-center gap-3 font-semibold text-lg transition-colors active:bg-slate-100 dark:active:bg-slate-600"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>image</span>
          从相册选择
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileUpload}
        />
      </div>

      {/* History Section */}
      <div className="w-full pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">最近扫描</h3>
          <button className="text-primary text-sm font-semibold hover:text-blue-600 transition-colors">查看全部</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 snap-x scrollbar-hide -mx-6 px-6">
          {state.history.map(record => (
            <HistoryCard 
              key={record.id} 
              record={record} 
              onClick={(r) => setState(prev => ({ ...prev, currentScan: r, view: 'RESULT' }))} 
            />
          ))}
        </div>
      </div>
    </div>
  );

  const renderResult = () => (
    <main className="flex-1 px-4 py-6 overflow-y-auto pb-32 max-w-md mx-auto w-full">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">菜单详情</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            发现 {state.currentScan?.items.length || 0} 个菜品
          </p>
        </div>
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary ring-2 ring-white dark:ring-background-dark">EN</div>
          <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-600 dark:text-slate-300 ring-2 ring-white dark:ring-background-dark">CN</div>
        </div>
      </div>
      
      <div className="flex flex-col gap-4">
        {state.currentScan?.items.map(item => (
          <MenuItemCard 
            key={item.id} 
            item={item} 
            onFavorite={toggleFavorite}
            isFavorite={state.favorites.some(f => f.id === item.id)}
          />
        ))}
        {(!state.currentScan?.items || state.currentScan.items.length === 0) && (
          <div className="text-center py-20 text-slate-400">
            没有发现菜品，请重新扫描
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pointer-events-none flex justify-center pb-8 pt-12">
        <button 
          onClick={() => setState(prev => ({ ...prev, view: 'HOME' }))}
          className="pointer-events-auto flex items-center justify-center gap-3 bg-primary hover:bg-blue-600 text-white font-bold text-lg h-14 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all w-full max-w-sm"
        >
          <span className="material-symbols-outlined">photo_camera</span>
          扫描新菜单
        </button>
      </div>
    </main>
  );

  const renderLoading = () => (
    <div className="fixed inset-0 z-[100] bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-slate-600 dark:text-slate-300 font-bold">正在翻译中...</p>
      <p className="text-slate-400 text-sm mt-2">AI 正在精准识别菜单内容</p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto w-full">
          <div className="w-12">
            {state.view !== 'HOME' && (
              <button 
                onClick={() => setState(prev => ({ ...prev, view: 'HOME' }))}
                className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
            )}
          </div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
            {state.view === 'HOME' ? '菜单翻译官' : '翻译结果'}
          </h1>
          <div className="w-12 flex justify-end">
            <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-700 dark:text-slate-300">
              <span className="material-symbols-outlined">history</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {state.view === 'HOME' ? renderHome() : renderResult()}

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pb-safe">
        <div className="flex justify-around items-center h-16 max-w-md mx-auto">
          <button 
            onClick={() => setState(prev => ({ ...prev, view: 'HOME' }))}
            className={`flex flex-col items-center justify-center w-full h-full ${state.view === 'HOME' ? 'text-primary' : 'text-slate-400'}`}
          >
            <span className={`material-symbols-outlined ${state.view === 'HOME' ? 'filled' : ''}`}>photo_camera</span>
            <span className="text-[10px] font-medium mt-1">扫描</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-slate-400 dark:text-slate-500">
            <span className="material-symbols-outlined">translate</span>
            <span className="text-[10px] font-medium mt-1">翻译</span>
          </button>
          <button className="flex flex-col items-center justify-center w-full h-full text-slate-400 dark:text-slate-500">
            <span className="material-symbols-outlined">favorite</span>
            <span className="text-[10px] font-medium mt-1">收藏</span>
          </button>
        </div>
      </nav>

      {isLoading && renderLoading()}
    </div>
  );
};

export default App;
