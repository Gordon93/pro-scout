import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkCurrentPlayers() {
  try {
    console.log('Checking current players in database...\n');
    
    // Get total count
    const { count: totalCount, error: countError } = await supabase
      .from('Players')
      .select('*', { count: 'exact', head: true });
    
    if (countError) {
      console.error('Error getting total count:', countError);
      return;
    }
    
    console.log(`Total players in database: ${totalCount}\n`);
    
    // Get players grouped by league
    const { data: allPlayers, error: fetchError } = await supabase
      .from('Players')
      .select('name, team, league, position, age')
      .order('league', { ascending: true })
      .order('team', { ascending: true })
      .order('name', { ascending: true });
    
    if (fetchError) {
      console.error('Error fetching players:', fetchError);
      return;
    }
    
    // Group players by league
    const playersByLeague = {};
    allPlayers.forEach(player => {
      const league = player.league || 'Unknown';
      if (!playersByLeague[league]) {
        playersByLeague[league] = [];
      }
      playersByLeague[league].push(player);
    });
    
    console.log('='.repeat(60));
    console.log('PLAYERS BY LEAGUE');
    console.log('='.repeat(60));
    
    Object.keys(playersByLeague).sort().forEach(league => {
      const players = playersByLeague[league];
      console.log(`\n${league} (${players.length} players):`);
      console.log('─'.repeat(league.length + 20));
      
      // Group by team within league
      const playersByTeam = {};
      players.forEach(player => {
        if (!playersByTeam[player.team]) {
          playersByTeam[player.team] = [];
        }
        playersByTeam[player.team].push(player);
      });
      
      Object.keys(playersByTeam).sort().forEach(team => {
        const teamPlayers = playersByTeam[team];
        console.log(`\n  ${team} (${teamPlayers.length} players):`);
        teamPlayers.forEach(player => {
          console.log(`    • ${player.name} (${player.position}, ${player.age} years)`);
        });
      });
    });
    
    // Summary statistics
    console.log('\n' + '='.repeat(60));
    console.log('SUMMARY STATISTICS');
    console.log('='.repeat(60));
    
    console.log(`Total Players: ${totalCount}`);
    console.log(`Total Leagues: ${Object.keys(playersByLeague).length}`);
    
    // League breakdown
    console.log('\nLeague Breakdown:');
    Object.keys(playersByLeague).sort().forEach(league => {
      console.log(`  • ${league}: ${playersByLeague[league].length} players`);
    });
    
    // Position breakdown
    const positionCount = {};
    allPlayers.forEach(player => {
      positionCount[player.position] = (positionCount[player.position] || 0) + 1;
    });
    
    console.log('\nPosition Breakdown:');
    Object.keys(positionCount).sort().forEach(pos => {
      console.log(`  • ${pos}: ${positionCount[pos]} players`);
    });
    
    // Age breakdown
    const ageGroups = {
      'Under 20': 0,
      '20-25': 0,
      '26-30': 0,
      'Over 30': 0
    };
    
    allPlayers.forEach(player => {
      if (player.age < 20) ageGroups['Under 20']++;
      else if (player.age <= 25) ageGroups['20-25']++;
      else if (player.age <= 30) ageGroups['26-30']++;
      else ageGroups['Over 30']++;
    });
    
    console.log('\nAge Breakdown:');
    Object.keys(ageGroups).forEach(ageGroup => {
      console.log(`  • ${ageGroup}: ${ageGroups[ageGroup]} players`);
    });
    
  } catch (error) {
    console.error('Error checking current players:', error);
  }
}

// Run the script
checkCurrentPlayers();
