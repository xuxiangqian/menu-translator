
export interface MenuItem {
  id: string;
  nameEn: string;
  nameCn: string;
  descriptionEn?: string;
  tags?: string[];
  isFavorite?: boolean;
}

export interface ScanRecord {
  id: string;
  timestamp: number;
  restaurantName: string;
  category: string;
  imageUrl: string;
  items: MenuItem[];
}

export type AppView = 'HOME' | 'RESULT' | 'HISTORY' | 'FAVORITES';

export interface AppState {
  view: AppView;
  currentScan?: ScanRecord;
  history: ScanRecord[];
  favorites: MenuItem[];
}
