import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function addPremierLeaguePlayers() {
  try {
    // Read the Premier League teams data
    const data = JSON.parse(fs.readFileSync('premier_league_teams.json', 'utf8'));
    
    const players = [];
    
    // Extract players from each team
    data.teams.forEach(team => {
      team.squad.forEach(player => {
        // Calculate age from date of birth
        const birthDate = new Date(player.dateOfBirth);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const actualAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate()) 
          ? age - 1 
          : age;
        
        players.push({
          name: player.name,
          age: actualAge,
          nationality: player.nationality,
          position: player.position,
          team: team.name
        });
      });
    });
    
    console.log(`Found ${players.length} players from ${data.teams.length} teams`);
    
    // Insert players into Supabase
    const { data: insertedPlayers, error } = await supabase
      .from('Players')
      .insert(players)
      .select();
    
    if (error) {
      console.error('Error inserting players:', error);
      return;
    }
    
    console.log(`Successfully inserted ${insertedPlayers.length} players into the database`);
    
    // Log some sample players
    console.log('\nSample players added:');
    insertedPlayers.slice(0, 5).forEach(player => {
      console.log(`- ${player.name} (${player.age} years, ${player.position}, ${player.team})`);
    });
    
  } catch (error) {
    console.error('Error processing data:', error);
  }
}

// Run the script
addPremierLeaguePlayers(); 