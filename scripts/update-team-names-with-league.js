import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// La Liga teams mapping
const laLigaTeamUpdates = [
  { oldName: "Real Madrid CF", newName: "Real Madrid CF (La Liga)" },
  { oldName: "FC Barcelona", newName: "FC Barcelona (La Liga)" },
  { oldName: "Atlético Madrid", newName: "Atlético Madrid (La Liga)" },
  { oldName: "Athletic Club", newName: "Athletic Club (La Liga)" },
  { oldName: "Real Sociedad", newName: "Real Sociedad (La Liga)" },
  { oldName: "Sevilla FC", newName: "Sevilla FC (La Liga)" },
  { oldName: "Real Betis", newName: "Real Betis (La Liga)" },
  { oldName: "Getafe CF", newName: "Getafe CF (La Liga)" },
  { oldName: "Villarreal CF", newName: "Villarreal CF (La Liga)" }
];

async function updateTeamNamesWithLeague() {
  try {
    console.log('Updating team names to include league information...');
    
    let totalUpdated = 0;
    
    // Update each La Liga team name
    for (const teamUpdate of laLigaTeamUpdates) {
      const { data: updatedPlayers, error } = await supabase
        .from('Players')
        .update({ team: teamUpdate.newName })
        .eq('team', teamUpdate.oldName)
        .select();
      
      if (error) {
        console.error(`Error updating ${teamUpdate.oldName}:`, error);
        continue;
      }
      
      console.log(`Updated ${updatedPlayers.length} players from ${teamUpdate.oldName} to ${teamUpdate.newName}`);
      totalUpdated += updatedPlayers.length;
    }
    
    console.log(`\nTotal La Liga players updated: ${totalUpdated}`);
    
    // Show some sample updated players
    const { data: samplePlayers, error: sampleError } = await supabase
      .from('Players')
      .select('name, team, position')
      .like('team', '%(La Liga)%')
      .limit(10);
    
    if (!sampleError && samplePlayers) {
      console.log('\nSample La Liga players:');
      samplePlayers.forEach(player => {
        console.log(`- ${player.name} (${player.team}) - ${player.position}`);
      });
    }
    
  } catch (error) {
    console.error('Error updating team names:', error);
  }
}

// Run the script
updateTeamNamesWithLeague();
