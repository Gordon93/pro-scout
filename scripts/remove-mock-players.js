import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// Mock data players to remove
const mockPlayers = [
  "Marcus Silva",
  "Alessandro Romano", 
  "Jamal Thompson",
  "Pablo Hernández",
  "Antoine Dubois",
  "Viktor Petrov",
  "Diego Santos",
  "Luka Modric Jr",
  "Kai Nakamura",
  "Samuel Okafor",
  "Emil Andersson",
  "Gabriel Costa"
];

async function removeMockPlayers() {
  try {
    console.log('Removing mock data players from database...\n');
    
    // First, let's check if these players exist in the database
    const { data: existingPlayers, error: fetchError } = await supabase
      .from('Players')
      .select('id, name, team, league')
      .in('name', mockPlayers);
    
    if (fetchError) {
      console.error('Error fetching players:', fetchError);
      return;
    }
    
    console.log(`Found ${existingPlayers.length} mock players in database:\n`);
    existingPlayers.forEach(player => {
      console.log(`  • ${player.name} (${player.team}) - ${player.league}`);
    });
    
    if (existingPlayers.length === 0) {
      console.log('No mock players found in database. They may have already been removed.');
      return;
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('REMOVING MOCK PLAYERS');
    console.log('='.repeat(60));
    
    let totalRemoved = 0;
    let totalSkipped = 0;
    
    // Remove each mock player
    for (const player of existingPlayers) {
      const { error: deleteError } = await supabase
        .from('Players')
        .delete()
        .eq('id', player.id);
      
      if (deleteError) {
        console.error(`Error removing ${player.name}:`, deleteError);
        totalSkipped++;
        continue;
      }
      
      console.log(`✓ Removed ${player.name} (${player.team})`);
      totalRemoved++;
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total players removed: ${totalRemoved}`);
    console.log(`Total players skipped: ${totalSkipped}`);
    console.log(`Total players processed: ${totalRemoved + totalSkipped}`);
    
    // Verify removal by checking again
    const { data: remainingPlayers, error: verifyError } = await supabase
      .from('Players')
      .select('id, name, team, league')
      .in('name', mockPlayers);
    
    if (!verifyError) {
      if (remainingPlayers.length === 0) {
        console.log('\n✅ All mock players successfully removed!');
      } else {
        console.log(`\n⚠ ${remainingPlayers.length} mock players still remain:`);
        remainingPlayers.forEach(player => {
          console.log(`  • ${player.name} (${player.team})`);
        });
      }
    }
    
    // Show total player count after removal
    const { count: totalCount, error: countError } = await supabase
      .from('Players')
      .select('*', { count: 'exact', head: true });
    
    if (!countError) {
      console.log(`\nTotal players in database after removal: ${totalCount}`);
    }
    
  } catch (error) {
    console.error('Error removing mock players:', error);
  }
}

// Run the script
removeMockPlayers();
