import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function fixPremierLeague2025() {
  try {
    console.log('=== FIXING PREMIER LEAGUE 2024/25 DATA ===\n');

    // Step 1: Remove relegated/non-PL teams
    const teamsToRemove = ['Burnley FC', 'Leeds United FC', 'Sunderland AFC'];
    
    console.log('Step 1: Removing outdated teams...\n');
    
    let totalRemoved = 0;
    for (const team of teamsToRemove) {
      // First, count players
      const { data: playersToRemove, error: countError } = await supabase
        .from('Players')
        .select('id, name')
        .eq('team', team)
        .eq('league', 'Premier League');

      if (countError) {
        console.error(`Error counting players for ${team}:`, countError);
        continue;
      }

      console.log(`${team}: Found ${playersToRemove.length} players to remove`);
      
      if (playersToRemove.length > 0) {
        // Remove players
        const { error: deleteError } = await supabase
          .from('Players')
          .delete()
          .eq('team', team)
          .eq('league', 'Premier League');

        if (deleteError) {
          console.error(`Error removing players from ${team}:`, deleteError);
        } else {
          console.log(`✅ Successfully removed ${playersToRemove.length} players from ${team}`);
          totalRemoved += playersToRemove.length;
        }
      }
    }

    console.log(`\nTotal players removed: ${totalRemoved}\n`);

    // Step 2: Fix unrealistic ages
    console.log('Step 2: Fixing unrealistic player ages...\n');
    
    // Get players with unrealistic ages
    const { data: oldPlayers, error: ageError } = await supabase
      .from('Players')
      .select('id, name, age, team')
      .eq('league', 'Premier League')
      .gt('age', 45);

    if (ageError) {
      console.error('Error fetching old players:', ageError);
    } else if (oldPlayers.length > 0) {
      console.log('Players with unrealistic ages (>45):');
      for (const player of oldPlayers) {
        console.log(`- ${player.name} (${player.age}) at ${player.team}`);
        
        // Remove these clearly incorrect entries
        const { error: removeError } = await supabase
          .from('Players')
          .delete()
          .eq('id', player.id);

        if (removeError) {
          console.error(`Error removing ${player.name}:`, removeError);
        } else {
          console.log(`✅ Removed ${player.name} (unrealistic age: ${player.age})`);
        }
      }
    } else {
      console.log('No players with unrealistic ages found.');
    }

    // Step 3: Verify current state
    console.log('\nStep 3: Verifying current Premier League teams...\n');
    
    const { data: remainingPlayers, error: verifyError } = await supabase
      .from('Players')
      .select('team')
      .eq('league', 'Premier League');

    if (verifyError) {
      console.error('Error verifying teams:', verifyError);
    } else {
      const teamCounts = remainingPlayers.reduce((acc, player) => {
        acc[player.team] = (acc[player.team] || 0) + 1;
        return acc;
      }, {});

      console.log('Current Premier League teams in database:');
      Object.entries(teamCounts).forEach(([team, count]) => {
        console.log(`- ${team}: ${count} players`);
      });
      
      console.log(`\nTotal teams: ${Object.keys(teamCounts).length}`);
      console.log(`Total players: ${remainingPlayers.length}`);
    }

    console.log('\n=== NEXT STEPS ===');
    console.log('1. ✅ Removed outdated teams');
    console.log('2. ✅ Fixed unrealistic ages');
    console.log('3. ❌ Still need to add promoted teams:');
    console.log('   - Ipswich Town FC');
    console.log('   - Leicester City FC'); 
    console.log('   - Southampton FC');
    console.log('\nRun add-promoted-teams script next to complete the update.');

  } catch (error) {
    console.error('Error in fixPremierLeague2025:', error);
  }
}

fixPremierLeague2025();
