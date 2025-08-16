import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export interface WatchlistItem {
  id: number;
  user_id: string;
  player_id: number;
  created_at: string;
  player: {
    id: number;
    name: string | null;
    age: number | null;
    position: string | null;
    team: string | null;
    nationality: string | null;
    market_value: string | null;
    created_at: string;
  };
}

export const useWatchlist = () => {
  const queryClient = useQueryClient();

  const { data: watchlist, isLoading, error } = useQuery({
    queryKey: ["watchlist"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("watchlist")
        .select(`
          *,
          player:Players(*)
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching watchlist:", error);
        throw error;
      }

      return data as WatchlistItem[];
    },
    enabled: !!supabase.auth.getUser(),
  });

  const addToWatchlist = useMutation({
    mutationFn: async (playerId: number) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("watchlist")
        .insert({
          user_id: user.id,
          player_id: playerId,
        });

      if (error) {
        console.error("Error adding to watchlist:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlist"] });
      toast.success("Added to watchlist");
    },
    onError: (error: any) => {
      console.error("Error adding to watchlist:", error);
      if (error.message?.includes("duplicate")) {
        toast.error("Player is already in your watchlist");
      } else {
        toast.error("Failed to add to watchlist");
      }
    },
  });

  const removeFromWatchlist = useMutation({
    mutationFn: async (playerId: number) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("watchlist")
        .delete()
        .eq("user_id", user.id)
        .eq("player_id", playerId);

      if (error) {
        console.error("Error removing from watchlist:", error);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["watchlist"] });
      toast.success("Removed from watchlist");
    },
    onError: (error) => {
      console.error("Error removing from watchlist:", error);
      toast.error("Failed to remove from watchlist");
    },
  });

  const isInWatchlist = (playerId: number) => {
    return watchlist?.some(item => item.player_id === playerId) || false;
  };

  return {
    watchlist,
    isLoading,
    error,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };
};
