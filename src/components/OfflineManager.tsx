import { useState, useEffect } from 'react';
import { Product, Category } from './ProductCard';
import { Section } from './SectionStatus';

export interface OfflineData {
  products: Product[];
  sections: Section[];
  categories: Category[];
  lastSync: number;
}

export class OfflineManager {
  private static instance: OfflineManager;
  private isOnline: boolean = navigator.onLine;
  private listeners: Array<(isOnline: boolean) => void> = [];

  static getInstance(): OfflineManager {
    if (!OfflineManager.instance) {
      OfflineManager.instance = new OfflineManager();
    }
    return OfflineManager.instance;
  }

  constructor() {
    window.addEventListener('online', this.handleOnline.bind(this));
    window.addEventListener('offline', this.handleOffline.bind(this));
  }

  private handleOnline() {
    this.isOnline = true;
    this.notifyListeners();
    this.syncPendingData();
  }

  private handleOffline() {
    this.isOnline = false;
    this.notifyListeners();
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.isOnline));
  }

  public onConnectionChange(listener: (isOnline: boolean) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  public getConnectionStatus(): boolean {
    return this.isOnline;
  }

  // Local Storage Methods
  public saveData(key: string, data: any): void {
    try {
      localStorage.setItem(key, JSON.stringify({
        data,
        timestamp: Date.now(),
        synced: this.isOnline
      }));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }

  public loadData<T>(key: string): T | null {
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return null;
      
      const parsed = JSON.parse(stored);
      return parsed.data;
    } catch (error) {
      console.error('Failed to load data from localStorage:', error);
      return null;
    }
  }

  public saveProducts(products: Product[]): void {
    this.saveData('products', products);
  }

  public loadProducts(): Product[] {
    return this.loadData<Product[]>('products') || [];
  }

  public saveSections(sections: Section[]): void {
    this.saveData('sections', sections);
  }

  public loadSections(): Section[] {
    return this.loadData<Section[]>('sections') || [];
  }

  public saveCategories(categories: Category[]): void {
    this.saveData('categories', categories);
  }

  public loadCategories(): Category[] {
    return this.loadData<Category[]>('categories') || [];
  }

  // Pending Changes Management
  public addPendingChange(change: any): void {
    try {
      const pending = this.loadData<any[]>('pendingChanges') || [];
      pending.push({
        ...change,
        timestamp: Date.now(),
        id: Math.random().toString(36).substr(2, 9)
      });
      this.saveData('pendingChanges', pending);
    } catch (error) {
      console.error('Failed to save pending change:', error);
    }
  }

  public getPendingChanges(): any[] {
    return this.loadData<any[]>('pendingChanges') || [];
  }

  public clearPendingChanges(): void {
    localStorage.removeItem('pendingChanges');
  }

  private async syncPendingData(): Promise<void> {
    if (!this.isOnline) return;

    try {
      const pendingChanges = this.getPendingChanges();
      
      if (pendingChanges.length > 0) {
        console.log('Syncing pending changes:', pendingChanges);
        
        // In a real app, you would send these to your backend
        // For now, we'll just clear them since we're using local storage
        this.clearPendingChanges();
        
        // Mark all data as synced
        this.markDataAsSynced();
      }
    } catch (error) {
      console.error('Failed to sync pending data:', error);
    }
  }

  private markDataAsSynced(): void {
    const keys = ['products', 'sections', 'categories'];
    keys.forEach(key => {
      const data = this.loadData(key);
      if (data) {
        this.saveData(key, data);
      }
    });
  }

  // Cache Management
  public clearCache(): void {
    const keys = ['products', 'sections', 'categories', 'pendingChanges'];
    keys.forEach(key => {
      localStorage.removeItem(key);
    });
  }

  public getCacheInfo(): any {
    const keys = ['products', 'sections', 'categories', 'pendingChanges'];
    const info: any = {};
    
    keys.forEach(key => {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          info[key] = {
            size: stored.length,
            timestamp: parsed.timestamp,
            synced: parsed.synced,
            itemCount: Array.isArray(parsed.data) ? parsed.data.length : 1
          };
        } catch (error) {
          info[key] = { error: 'Invalid data' };
        }
      }
    });
    
    return info;
  }
}

// React Hook for using OfflineManager
export function useOfflineManager() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const offlineManager = OfflineManager.getInstance();

  useEffect(() => {
    const unsubscribe = offlineManager.onConnectionChange(setIsOnline);
    return unsubscribe;
  }, [offlineManager]);

  return {
    isOnline,
    offlineManager,
    saveProducts: offlineManager.saveProducts.bind(offlineManager),
    loadProducts: offlineManager.loadProducts.bind(offlineManager),
    saveSections: offlineManager.saveSections.bind(offlineManager),
    loadSections: offlineManager.loadSections.bind(offlineManager),
    saveCategories: offlineManager.saveCategories.bind(offlineManager),
    loadCategories: offlineManager.loadCategories.bind(offlineManager),
    addPendingChange: offlineManager.addPendingChange.bind(offlineManager),
    getPendingChanges: offlineManager.getPendingChanges.bind(offlineManager),
    clearCache: offlineManager.clearCache.bind(offlineManager),
    getCacheInfo: offlineManager.getCacheInfo.bind(offlineManager)
  };
}