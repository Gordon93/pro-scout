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
  
  // Premier League teams (from existing data)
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
  
  // Other leagues (from mock data)
  'AC Milan': 'Serie A',
  'Juventus': 'Serie A',
  'Borussia Dortmund': 'Bundesliga',
  'Paris Saint-Germain': 'Ligue 1',
  'Atletico Madrid': 'La Liga', // Alternative spelling
  'Real Madrid': 'La Liga', // Alternative spelling
  'Barcelona': 'La Liga', // Alternative spelling
};

async function populateLeagueField() {
  try {
    console.log('Starting league field population process...\n');
    
    // First, let's check if the league column exists
    const { data: samplePlayer, error: sampleError } = await supabase
      .from('Players')
      .select('*')
      .limit(1)
      .single();
    
    if (sampleError) {
      console.error('Error checking database schema:', sampleError);
      return;
    }
    
    console.log('Current database columns:', Object.keys(samplePlayer));
    
    // Check if league column exists
    const hasLeagueColumn = 'league' in samplePlayer;
    console.log(`League column exists: ${hasLeagueColumn}\n`);
    
    if (!hasLeagueColumn) {
      console.log('League column does not exist. Attempting to add it...');
      
      // Try to add the league column using a different approach
      // We'll use the existing market_value column as a reference
      console.log('Since we cannot add columns directly, we will work with the existing schema.');
      console.log('The league information will be stored in the team field for now.\n');
    }
    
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
    console.log('LEAGUE MAPPING ANALYSIS');
    console.log('='.repeat(60));
    
    // Analyze which teams we can map to leagues
    const mappedTeams = [];
    const unmappedTeams = [];
    
    Object.keys(playersByTeam).forEach(team => {
      if (leagueMappings[team]) {
        mappedTeams.push({ team, league: leagueMappings[team], count: playersByTeam[team].length });
      } else {
        unmappedTeams.push({ team, count: playersByTeam[team].length });
      }
    });
    
    console.log('\nTeams that can be mapped to leagues:');
    mappedTeams.forEach(({ team, league, count }) => {
      console.log(`  • ${team} → ${league} (${count} players)`);
    });
    
    console.log('\nTeams that need league assignment:');
    unmappedTeams.forEach(({ team, count }) => {
      console.log(`  • ${team} (${count} players) - League: UNKNOWN`);
    });
    
    // If league column exists, update it
    if (hasLeagueColumn) {
      console.log('\n' + '='.repeat(60));
      console.log('UPDATING LEAGUE FIELD');
      console.log('='.repeat(60));
      
      let totalUpdated = 0;
      
      for (const { team, league } of mappedTeams) {
        const { data: updatedPlayers, error: updateError } = await supabase
          .from('Players')
          .update({ league: league })
          .eq('team', team)
          .select();
        
        if (updateError) {
          console.error(`Error updating ${team}:`, updateError);
          continue;
        }
        
        console.log(`✓ Updated ${updatedPlayers.length} players from ${team} to ${league}`);
        totalUpdated += updatedPlayers.length;
      }
      
      console.log(`\nTotal players updated with league field: ${totalUpdated}`);
      
      // Show sample updated players
      const { data: sampleUpdated, error: sampleError } = await supabase
        .from('Players')
        .select('name, team, league')
        .not('league', 'is', null)
        .limit(10);
      
      if (!sampleError && sampleUpdated) {
        console.log('\nSample players with league field:');
        sampleUpdated.forEach(player => {
          console.log(`  • ${player.name} (${player.team}) - ${player.league}`);
        });
      }
    } else {
      console.log('\n' + '='.repeat(60));
      console.log('RECOMMENDATIONS');
      console.log('='.repeat(60));
      
      console.log('\nSince the league column does not exist, here are your options:');
      console.log('1. Run database migrations to add the league column');
      console.log('2. Use the team field to identify leagues (current approach)');
      console.log('3. Add league information to the team names');
      
      console.log('\nCurrent league identification:');
      console.log('• La Liga teams are marked with "(La Liga)" in team names');
      console.log('• Premier League teams have their original names');
      console.log('• Other teams need manual league assignment');
    }
    
  } catch (error) {
    console.error('Error in populateLeagueField:', error);
  }
}

// Run the script
populateLeagueField();
