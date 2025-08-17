import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// Market value mappings for La Liga players (2024/25 season estimates)
const marketValues = {
  // Real Madrid CF
  'Kylian Mbappé': '€180M',
  'Jude Bellingham': '€150M',
  'Vinícius Júnior': '€150M',
  'Rodrygo': '€100M',
  'Eduardo Camavinga': '€90M',
  'Aurélien Tchouaméni': '€90M',
  'Federico Valverde': '€100M',
  'Éder Militão': '€70M',
  'Thibaut Courtois': '€45M',
  'Antonio Rüdiger': '€45M',
  'David Alaba': '€35M',
  'Dani Carvajal': '€25M',
  'Ferland Mendy': '€30M',
  'Fran García': '€25M',
  'Andriy Lunin': '€20M',
  'Kepa Arrizabalaga': '€15M',
  'Nacho': '€10M',
  'Lucas Vázquez': '€8M',
  'Toni Kroos': '€15M',
  'Luka Modrić': '€10M',
  'Joselu': '€8M',
  'Endrick': '€60M',
  'Arda Güler': '€40M',

  // FC Barcelona
  'Robert Lewandowski': '€45M',
  'Frenkie de Jong': '€80M',
  'Pedri': '€100M',
  'Ronald Araújo': '€80M',
  'Marc-André ter Stegen': '€35M',
  'Raphinha': '€60M',
  'João Cancelo': '€35M',
  'Koundé': '€60M',
  'Andreas Christensen': '€35M',
  'İlkay Gündoğan': '€20M',
  'Oriol Romeu': '€15M',
  'Alejandro Balde': '€50M',
  'Gavi': '€90M',
  'Ferran Torres': '€45M',
  'João Félix': '€50M',
  'Lamine Yamal': '€75M',
  'Iñaki Peña': '€15M',
  'Vitor Roque': '€40M',

  // Atlético Madrid
  'Antoine Griezmann': '€35M',
  'Jan Oblak': '€35M',
  'José María Giménez': '€45M',
  'Rodrigo De Paul': '€40M',
  'Marcos Llorente': '€35M',
  'Nahuel Molina': '€40M',
  'Álvaro Morata': '€25M',
  'Mario Hermoso': '€25M',
  'Stefan Savić': '€20M',
  'Koke': '€20M',
  'Saúl Ñíguez': '€25M',
  'Thomas Lemar': '€20M',
  'Yannick Carrasco': '€25M',
  'Axel Witsel': '€8M',
  'Ivo Grbić': '€15M',
  'Reinildo': '€20M',
  'Memphis Depay': '€20M',

  // Athletic Club
  'Iñaki Williams': '€28M',
  'Nico Williams': '€50M',
  'Unai Simón': '€25M',
  'Dani Vivian': '€30M',
  'Yeray Álvarez': '€20M',
  'Iñigo Martínez': '€15M',
  'Ander Herrera': '€8M',
  'Dani García': '€8M',
  'Mikel Vesga': '€15M',
  'Oihan Sancet': '€25M',
  'Gorka Guruzeta': '€15M',
  'Asier Villalibre': '€8M',
  'Yuri Berchiche': '€8M',
  'Óscar de Marcos': '€5M',
  'Julen Agirrezabala': '€12M',

  // Real Sociedad
  'Takefusa Kubo': '€40M',
  'Mikel Oyarzabal': '€50M',
  'Martín Zubimendi': '€60M',
  'Mikel Merino': '€35M',
  'Robin Le Normand': '€35M',
  'Álex Remiro': '€20M',
  'Brais Méndez': '€25M',
  'Ander Barrenetxea': '€20M',
  'Igor Zubeldia': '€20M',
  'Hamari Traoré': '€15M',
  'Aihen Muñoz': '€15M',
  'Aritz Elustondo': '€12M',
  'Carlos Fernández': '€15M',
  'Umar Sadiq': '€20M',
  'Gaizka Ayesa': '€8M',

  // Sevilla FC
  'Youssef En-Nesyri': '€25M',
  'Lucas Ocampos': '€20M',
  'Joan Jordán': '€15M',
  'Marcos Acuña': '€15M',
  'Loïc Badé': '€25M',
  'Marko Dmitrović': '€12M',
  'Nemanja Gudelj': '€12M',
  'Óliver Torres': '€15M',
  'Boubakary Soumaré': '€20M',
  'Jesús Navas': '€5M',
  'Adnan Januzaj': '€8M',
  'Dodi Lukébakio': '€15M',
  'Rafa Mir': '€12M',
  'Orjan Nyland': '€8M',

  // Real Betis
  'Nabil Fekir': '€25M',
  'William Carvalho': '€15M',
  'Guido Rodríguez': '€20M',
  'Germán Pezzella': '€12M',
  'Marc Bartra': '€12M',
  'Claudio Bravo': '€3M',
  'Rui Silva': '€15M',
  'Juan Miranda': '€15M',
  'Héctor Bellerín': '€8M',
  'Sergio Canales': '€12M',
  'Ayoze Pérez': '€12M',
  'Borja Iglesias': '€15M',
  'Luiz Henrique': '€20M',
  'Willian José': '€8M',

  // Getafe CF
  'Mason Greenwood': '€25M',
  'Enes Ünal': '€20M',
  'Mauro Arambarri': '€15M',
  'Nemanja Maksimović': '€12M',
  'David Soria': '€12M',
  'Dakonam': '€8M',
  'Stefan Mitrović': '€8M',
  'Omar Alderete': '€12M',
  'Mathías Olivera': '€15M',
  'Damián Suárez': '€5M',
  'Carles Aleñá': '€12M',
  'Jaime Mata': '€5M',
  'Juanmi Latasa': '€8M',
  'Daniel Fuzato': '€8M',

  // Villarreal CF
  'Gerard Moreno': '€25M',
  'Pau Torres': '€45M',
  'Dani Parejo': '€15M',
  'Yéremy Pino': '€30M',
  'Alex Baena': '€25M',
  'Juan Foyth': '€20M',
  'Filip Jörgensen': '€15M',
  'Manu Trigueros': '€12M',
  'Alfonso Pedraza': '€15M',
  'Aïssa Mandi': '€8M',
  'Étienne Capoue': '€5M',
  'José Luis Morales': '€5M',
  'Pepe Reina': '€2M',
  'Raúl Albiol': '€3M'
};

// Default market values by position and age for players not in the specific list
const defaultMarketValues = {
  GK: {
    'Under 20': '€5M',
    '20-25': '€15M',
    '26-30': '€20M',
    'Over 30': '€10M'
  },
  CB: {
    'Under 20': '€8M',
    '20-25': '€25M',
    '26-30': '€30M',
    'Over 30': '€15M'
  },
  LB: {
    'Under 20': '€10M',
    '20-25': '€20M',
    '26-30': '€25M',
    'Over 30': '€12M'
  },
  RB: {
    'Under 20': '€10M',
    '20-25': '€20M',
    '26-30': '€25M',
    'Over 30': '€12M'
  },
  CDM: {
    'Under 20': '€12M',
    '20-25': '€30M',
    '26-30': '€35M',
    'Over 30': '€18M'
  },
  CM: {
    'Under 20': '€15M',
    '20-25': '€35M',
    '26-30': '€40M',
    'Over 30': '€20M'
  },
  CAM: {
    'Under 20': '€20M',
    '20-25': '€45M',
    '26-30': '€50M',
    'Over 30': '€25M'
  },
  LW: {
    'Under 20': '€18M',
    '20-25': '€40M',
    '26-30': '€45M',
    'Over 30': '€22M'
  },
  RW: {
    'Under 20': '€18M',
    '20-25': '€40M',
    '26-30': '€45M',
    'Over 30': '€22M'
  },
  ST: {
    'Under 20': '€20M',
    '20-25': '€45M',
    '26-30': '€50M',
    'Over 30': '€25M'
  }
};

function getAgeGroup(age) {
  if (age < 20) return 'Under 20';
  if (age <= 25) return '20-25';
  if (age <= 30) return '26-30';
  return 'Over 30';
}

function getMarketValue(player) {
  // Check if player has a specific market value
  if (marketValues[player.name]) {
    return marketValues[player.name];
  }
  
  // Use default market value based on position and age
  const ageGroup = getAgeGroup(player.age);
  const positionDefaults = defaultMarketValues[player.position];
  
  if (positionDefaults && positionDefaults[ageGroup]) {
    return positionDefaults[ageGroup];
  }
  
  // Fallback default
  return '€10M';
}

async function addLaLigaMarketValues() {
  try {
    console.log('Fetching La Liga players to add market values...\n');
    
    // Get all La Liga players
    const { data: laLigaPlayers, error } = await supabase
      .from('Players')
      .select('*')
      .eq('league', 'La Liga')
      .order('team', { ascending: true })
      .order('name', { ascending: true });
    
    if (error) {
      console.error('Error fetching La Liga players:', error);
      return;
    }
    
    console.log(`Found ${laLigaPlayers.length} La Liga players\n`);
    
    let totalUpdated = 0;
    let totalSkipped = 0;
    
    console.log('='.repeat(60));
    console.log('UPDATING MARKET VALUES');
    console.log('='.repeat(60));
    
    // Update each player with their market value
    for (const player of laLigaPlayers) {
      const marketValue = getMarketValue(player);
      
      const { data: updatedPlayer, error: updateError } = await supabase
        .from('Players')
        .update({ market_value: marketValue })
        .eq('id', player.id)
        .select()
        .single();
      
      if (updateError) {
        console.error(`Error updating ${player.name}:`, updateError);
        totalSkipped++;
        continue;
      }
      
      console.log(`✓ ${player.name} (${player.team}) - ${player.position}, ${player.age} years → ${marketValue}`);
      totalUpdated++;
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total players updated: ${totalUpdated}`);
    console.log(`Total players skipped: ${totalSkipped}`);
    console.log(`Total players processed: ${totalUpdated + totalSkipped}`);
    
    // Show market value breakdown
    const { data: updatedPlayers, error: breakdownError } = await supabase
      .from('Players')
      .select('name, team, position, age, market_value')
      .eq('league', 'La Liga')
      .not('market_value', 'is', null)
      .order('market_value', { ascending: false })
      .limit(20);
    
    if (!breakdownError && updatedPlayers) {
      console.log('\nTop 20 La Liga players by market value:');
      updatedPlayers.forEach((player, index) => {
        console.log(`${index + 1}. ${player.name} (${player.team}) - ${player.market_value} (${player.position}, ${player.age} years)`);
      });
    }
    
    // Market value ranges
    const { data: allLaLigaPlayers, error: rangeError } = await supabase
      .from('Players')
      .select('market_value')
      .eq('league', 'La Liga')
      .not('market_value', 'is', null);
    
    if (!rangeError && allLaLigaPlayers) {
      const valueRanges = {
        '€100M+': 0,
        '€50M-€99M': 0,
        '€25M-€49M': 0,
        '€10M-€24M': 0,
        'Under €10M': 0
      };
      
      allLaLigaPlayers.forEach(player => {
        const value = player.market_value;
        const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
        
        if (numericValue >= 100) valueRanges['€100M+']++;
        else if (numericValue >= 50) valueRanges['€50M-€99M']++;
        else if (numericValue >= 25) valueRanges['€25M-€49M']++;
        else if (numericValue >= 10) valueRanges['€10M-€24M']++;
        else valueRanges['Under €10M']++;
      });
      
      console.log('\nMarket value distribution:');
      Object.keys(valueRanges).forEach(range => {
        console.log(`  • ${range}: ${valueRanges[range]} players`);
      });
    }
    
  } catch (error) {
    console.error('Error adding La Liga market values:', error);
  }
}

// Run the script
addLaLigaMarketValues();
