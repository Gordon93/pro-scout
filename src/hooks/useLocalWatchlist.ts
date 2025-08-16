import { useState, useEffect } from "react";
import { toast } from "sonner";

export interface LocalWatchlistItem {
  id: number;
  name: string | null;
  age: number | null;
  position: string | null;
  team: string | null;
  nationality: string | null;
  market_value: string | null;
  addedAt: string;
}

const WATCHLIST_STORAGE_KEY = "pro-scout-watchlist";

export const useLocalWatchlist = () => {
  const [watchlist, setWatchlist] = useState<LocalWatchlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load watchlist from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(WATCHLIST_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setWatchlist(parsed);
      }
    } catch (error) {
      console.error("Error loading watchlist from localStorage:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save watchlist to localStorage whenever it changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
      } catch (error) {
        console.error("Error saving watchlist to localStorage:", error);
      }
    }
  }, [watchlist, isLoading]);

  const addToWatchlist = (player: {
    id: number;
    name: string | null;
    age: number | null;
    position: string | null;
    team: string | null;
    nationality: string | null;
    market_value: string | null;
  }) => {
    const isAlreadyInWatchlist = watchlist.some(item => item.id === player.id);
    
    if (isAlreadyInWatchlist) {
      toast.error("Player is already in your watchlist");
      return;
    }

    const newItem: LocalWatchlistItem = {
      ...player,
      addedAt: new Date().toISOString(),
    };

    setWatchlist(prev => [newItem, ...prev]);
    toast.success("Added to watchlist");
  };

  const removeFromWatchlist = (playerId: number) => {
    setWatchlist(prev => prev.filter(item => item.id !== playerId));
    toast.success("Removed from watchlist");
  };

  const isInWatchlist = (playerId: number) => {
    return watchlist.some(item => item.id === playerId);
  };

  const clearWatchlist = () => {
    setWatchlist([]);
    toast.success("Watchlist cleared");
  };

  return {
    watchlist,
    isLoading,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
    clearWatchlist,
  };
};
