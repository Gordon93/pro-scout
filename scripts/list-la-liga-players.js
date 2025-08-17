import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function listLaLigaPlayers() {
  try {
    console.log('Fetching all La Liga players from database...\n');
    
    // Get all La Liga players
    const { data: laLigaPlayers, error } = await supabase
      .from('Players')
      .select('*')
      .like('team', '%(La Liga)%')
      .order('team', { ascending: true })
      .order('name', { ascending: true });
    
    if (error) {
      console.error('Error fetching La Liga players:', error);
      return;
    }
    
    console.log(`Total La Liga players found: ${laLigaPlayers.length}\n`);
    
    // Group players by team
    const playersByTeam = {};
    laLigaPlayers.forEach(player => {
      if (!playersByTeam[player.team]) {
        playersByTeam[player.team] = [];
      }
      playersByTeam[player.team].push(player);
    });
    
    // Display players grouped by team
    Object.keys(playersByTeam).sort().forEach(team => {
      console.log(`\n${team} (${playersByTeam[team].length} players):`);
      console.log('─'.repeat(team.length + 20));
      
      playersByTeam[team].forEach(player => {
        console.log(`  • ${player.name} (${player.age} years, ${player.position}, ${player.nationality})`);
      });
    });
    
    // Summary statistics
    console.log('\n' + '='.repeat(50));
    console.log('LA LIGA PLAYERS SUMMARY');
    console.log('='.repeat(50));
    
    const totalPlayers = laLigaPlayers.length;
    const teams = Object.keys(playersByTeam).length;
    
    // Position breakdown
    const positionCount = {};
    laLigaPlayers.forEach(player => {
      positionCount[player.position] = (positionCount[player.position] || 0) + 1;
    });
    
    // Age breakdown
    const ageGroups = {
      'Under 20': 0,
      '20-25': 0,
      '26-30': 0,
      'Over 30': 0
    };
    
    laLigaPlayers.forEach(player => {
      if (player.age < 20) ageGroups['Under 20']++;
      else if (player.age <= 25) ageGroups['20-25']++;
      else if (player.age <= 30) ageGroups['26-30']++;
      else ageGroups['Over 30']++;
    });
    
    console.log(`Total Players: ${totalPlayers}`);
    console.log(`Teams: ${teams}`);
    console.log('\nPosition Breakdown:');
    Object.keys(positionCount).sort().forEach(pos => {
      console.log(`  ${pos}: ${positionCount[pos]} players`);
    });
    
    console.log('\nAge Breakdown:');
    Object.keys(ageGroups).forEach(ageGroup => {
      console.log(`  ${ageGroup}: ${ageGroups[ageGroup]} players`);
    });
    
  } catch (error) {
    console.error('Error listing La Liga players:', error);
  }
}

// Run the script
listLaLigaPlayers();
