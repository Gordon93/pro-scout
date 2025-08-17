import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// League mappings based on team names
const leagueMappings = {
  // La Liga teams
  'Real Madrid CF (La Liga)': 'La Liga',
  'FC Barcelona (La Liga)': 'La Liga',
  'Atlético Madrid (La Liga)': 'La Liga',
  'Athletic Club (La Liga)': 'La Liga',
  'Real Sociedad (La Liga)': 'La Liga',
  'Sevilla FC (La Liga)': 'La Liga',
  'Real Betis (La Liga)': 'La Liga',
  'Getafe CF (La Liga)': 'La Liga',
  'Villarreal CF (La Liga)': 'La Liga',
  
  // Premier League teams
  'Arsenal FC': 'Premier League',
  'Aston Villa FC': 'Premier League',
  'Chelsea FC': 'Premier League',
  'Everton FC': 'Premier League',
  'Fulham FC': 'Premier League',
  'Liverpool FC': 'Premier League',
  'Manchester City FC': 'Premier League',
  'Manchester United FC': 'Premier League',
  'Newcastle United FC': 'Premier League',
  'Sunderland AFC': 'Premier League',
  'Tottenham Hotspur FC': 'Premier League',
  'Wolverhampton Wanderers FC': 'Premier League',
  'Burnley FC': 'Premier League',
  'Leeds United FC': 'Premier League',
  'Nottingham Forest FC': 'Premier League',
  'Crystal Palace FC': 'Premier League',
  'Brighton & Hove Albion FC': 'Premier League',
  'Brentford FC': 'Premier League',
  'West Ham United FC': 'Premier League',
  'AFC Bournemouth': 'Premier League',
  
  // Other leagues
  'Real Madrid': 'La Liga', // Alternative spelling
  'Al-Nassar': 'Saudi Pro League',
  'Inter Miami': 'MLS',
};

async function populateLeagueFieldFixed() {
  try {
    console.log('Starting league field population process (fixed for typo)...\n');
    
    // Get all players
    const { data: allPlayers, error: fetchError } = await supabase
      .from('Players')
      .select('*')
      .order('team', { ascending: true });
    
    if (fetchError) {
      console.error('Error fetching players:', fetchError);
      return;
    }
    
    console.log(`Found ${allPlayers.length} total players in database\n`);
    
    // Group players by current team
    const playersByTeam = {};
    allPlayers.forEach(player => {
      if (!playersByTeam[player.team]) {
        playersByTeam[player.team] = [];
      }
      playersByTeam[player.team].push(player);
    });
    
    console.log('Current teams in database:');
    Object.keys(playersByTeam).sort().forEach(team => {
      console.log(`  • ${team} (${playersByTeam[team].length} players)`);
    });
    
    console.log('\n' + '='.repeat(60));
    console.log('UPDATING LEAGUE FIELD');
    console.log('='.repeat(60));
    
    let totalUpdated = 0;
    let totalSkipped = 0;
    
    // Update each team with their league
    for (const [team, players] of Object.entries(playersByTeam)) {
      const league = leagueMappings[team];
      
      if (league) {
        const { data: updatedPlayers, error: updateError } = await supabase
          .from('Players')
          .update({ league: league }) // Using the correct 'league' column
          .eq('team', team)
          .select();
        
        if (updateError) {
          console.error(`Error updating ${team}:`, updateError);
          totalSkipped += players.length;
          continue;
        }
        
        console.log(`✓ Updated ${updatedPlayers.length} players from ${team} to ${league}`);
        totalUpdated += updatedPlayers.length;
      } else {
        console.log(`⚠ Skipped ${players.length} players from ${team} - No league mapping`);
        totalSkipped += players.length;
      }
    }
    
    console.log(`\n` + '='.repeat(60));
    console.log('SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total players updated: ${totalUpdated}`);
    console.log(`Total players skipped: ${totalSkipped}`);
    console.log(`Total players processed: ${totalUpdated + totalSkipped}`);
    
    // Show sample updated players
    const { data: sampleUpdated, error: sampleError } = await supabase
      .from('Players')
      .select('name, team, league')
      .not('league', 'is', null)
      .limit(15);
    
    if (!sampleError && sampleUpdated) {
      console.log('\nSample players with league field:');
      sampleUpdated.forEach(player => {
        console.log(`  • ${player.name} (${player.team}) - ${player.league}`);
      });
    }
    
    // Show league breakdown
    const { data: leagueBreakdown, error: breakdownError } = await supabase
      .from('Players')
      .select('league')
      .not('league', 'is', null);
    
    if (!breakdownError && leagueBreakdown) {
      const leagueCounts = {};
      leagueBreakdown.forEach(player => {
        leagueCounts[player.league] = (leagueCounts[player.league] || 0) + 1;
      });
      
      console.log('\nLeague breakdown:');
      Object.keys(leagueCounts).sort().forEach(league => {
        console.log(`  • ${league}: ${leagueCounts[league]} players`);
      });
    }
    
  } catch (error) {
    console.error('Error in populateLeagueFieldFixed:', error);
  }
}

// Run the script
populateLeagueFieldFixed();
