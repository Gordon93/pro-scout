import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function addLeagueColumn() {
  try {
    console.log('Adding league column to Players table...');
    
    // Add the league column using raw SQL
    const { error } = await supabase.rpc('exec_sql', {
      sql: 'ALTER TABLE "Players" ADD COLUMN IF NOT EXISTS league character varying;'
    });
    
    if (error) {
      console.error('Error adding league column:', error);
      
      // Try alternative approach using direct SQL
      console.log('Trying alternative approach...');
      const { error: error2 } = await supabase
        .from('Players')
        .select('id')
        .limit(1);
      
      if (error2) {
        console.error('Alternative approach failed:', error2);
      } else {
        console.log('Database connection working, but RPC not available');
      }
      return;
    }
    
    console.log('Successfully added league column to Players table');
    
    // Now update La Liga players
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
    
    const { data: updatedPlayers, error: updateError } = await supabase
      .from('Players')
      .update({ league: 'La Liga' })
      .in('team', laLigaTeams)
      .select();
    
    if (updateError) {
      console.error('Error updating La Liga players:', updateError);
      return;
    }
    
    console.log(`Successfully updated ${updatedPlayers.length} La Liga players with league field`);
    
  } catch (error) {
    console.error('Error in addLeagueColumn:', error);
  }
}

// Run the script
addLeagueColumn();
