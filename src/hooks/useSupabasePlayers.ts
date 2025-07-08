
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface SupabasePlayer {
  id: number;
  name: string | null;
  age: number | null;
  position: string | null;
  team: string | null;
  nationality: string | null;
  club: string | null;
  league: string | null;
  overall_rating: number | null;
  market_value: string | null;
  goals: number | null;
  assists: number | null;
  image: string | null;
  strengths: string[] | null;
  created_at: string;
}

export const useSupabasePlayers = () => {
  return useQuery({
    queryKey: ['supabase-players'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('Players')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching players:', error);
        throw error;
      }

      return data as SupabasePlayer[];
    },
  });
};
