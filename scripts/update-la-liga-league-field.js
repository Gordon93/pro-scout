import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// La Liga teams to update
const laLigaTeams = [
  "Real Madrid CF",
  "FC Barcelona", 
  "Atlético Madrid",
  "Athletic Club",
  "Real Sociedad",
  "Sevilla FC",
  "Real Betis",
  "Getafe CF",
  "Villarreal CF"
];

async function updateLaLigaLeagueField() {
  try {
    console.log('Updating league field for La Liga players...');
    
    // Update all players from La Liga teams to have "La Liga" in the league field
    const { data: updatedPlayers, error } = await supabase
      .from('Players')
      .update({ league: 'La Liga' })
      .in('team', laLigaTeams)
      .select();
    
    if (error) {
      console.error('Error updating players:', error);
      return;
    }
    
    console.log(`Successfully updated ${updatedPlayers.length} La Liga players with league field`);
    
    // Log some sample updated players
    console.log('\nSample updated La Liga players:');
    updatedPlayers.slice(0, 10).forEach(player => {
      console.log(`- ${player.name} (${player.team}) - League: ${player.league}`);
    });
    
  } catch (error) {
    console.error('Error updating La Liga league field:', error);
  }
}

// Run the script
updateLaLigaLeagueField();
