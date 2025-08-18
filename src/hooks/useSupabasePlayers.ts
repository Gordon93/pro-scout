import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface SupabasePlayer {
  id: number;
  name: string | null;
  age: number | null;
  position: string | null;
  team: string | null;
  nationality: string | null;
  league: string | null;
  market_value: string | null;
  video_url: string | null;
  created_at: string;
}

export const useSupabasePlayers = (league?: string) => {
  return useQuery({
    queryKey: ['supabase-players', league],
    queryFn: async () => {
      const baseQuery = supabase
        .from('Players')
        .select('*')
        .order('created_at', { ascending: false });

      const { data, error } = league && league !== 'all' 
        ? await baseQuery.eq('league', league)
        : await baseQuery;

      if (error) {
        console.error('Error fetching players:', error);
        throw error;
      }

      return (data || []) as SupabasePlayer[];
    },
    enabled: league !== undefined, // Only run query when league is provided
  });
};