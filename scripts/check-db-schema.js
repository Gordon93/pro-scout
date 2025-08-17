import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabaseSchema() {
  try {
    console.log('Checking database schema...');
    
    // Try to fetch a single player to see what columns are available
    const { data: player, error } = await supabase
      .from('Players')
      .select('*')
      .limit(1)
      .single();
    
    if (error) {
      console.error('Error fetching player:', error);
      return;
    }
    
    console.log('Available columns in Players table:');
    console.log(Object.keys(player));
    
    console.log('\nSample player data:');
    console.log(player);
    
  } catch (error) {
    console.error('Error checking schema:', error);
  }
}

// Run the script
checkDatabaseSchema();
