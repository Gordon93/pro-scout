import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

// La Liga teams data (2024/25 season)
const laLigaTeams = [
  {
    id: 86,
    name: "Real Madrid CF",
    shortName: "Real Madrid",
    tla: "RMA",
    squad: [
      { name: "Thibaut Courtois", position: "Goalkeeper", dateOfBirth: "1992-05-11", nationality: "Belgium" },
      { name: "Andriy Lunin", position: "Goalkeeper", dateOfBirth: "1999-02-11", nationality: "Ukraine" },
      { name: "Kepa Arrizabalaga", position: "Goalkeeper", dateOfBirth: "1994-10-03", nationality: "Spain" },
      { name: "Éder Militão", position: "Centre-Back", dateOfBirth: "1998-01-18", nationality: "Brazil" },
      { name: "David Alaba", position: "Centre-Back", dateOfBirth: "1992-06-24", nationality: "Austria" },
      { name: "Antonio Rüdiger", position: "Centre-Back", dateOfBirth: "1993-03-03", nationality: "Germany" },
      { name: "Nacho", position: "Centre-Back", dateOfBirth: "1990-01-18", nationality: "Spain" },
      { name: "Ferland Mendy", position: "Left-Back", dateOfBirth: "1995-06-08", nationality: "France" },
      { name: "Fran García", position: "Left-Back", dateOfBirth: "1999-08-14", nationality: "Spain" },
      { name: "Dani Carvajal", position: "Right-Back", dateOfBirth: "1992-01-11", nationality: "Spain" },
      { name: "Lucas Vázquez", position: "Right-Back", dateOfBirth: "1991-07-01", nationality: "Spain" },
      { name: "Aurélien Tchouaméni", position: "Defensive Midfield", dateOfBirth: "2000-01-27", nationality: "France" },
      { name: "Eduardo Camavinga", position: "Central Midfield", dateOfBirth: "2002-11-10", nationality: "France" },
      { name: "Federico Valverde", position: "Central Midfield", dateOfBirth: "1998-07-22", nationality: "Uruguay" },
      { name: "Toni Kroos", position: "Central Midfield", dateOfBirth: "1990-01-04", nationality: "Germany" },
      { name: "Luka Modrić", position: "Central Midfield", dateOfBirth: "1985-09-09", nationality: "Croatia" },
      { name: "Jude Bellingham", position: "Attacking Midfield", dateOfBirth: "2003-06-29", nationality: "England" },
      { name: "Vinícius Júnior", position: "Left Winger", dateOfBirth: "2000-07-12", nationality: "Brazil" },
      { name: "Rodrygo", position: "Right Winger", dateOfBirth: "2001-01-09", nationality: "Brazil" },
      { name: "Arda Güler", position: "Attacking Midfield", dateOfBirth: "2005-02-25", nationality: "Turkey" },
      { name: "Kylian Mbappé", position: "Centre-Forward", dateOfBirth: "1998-12-20", nationality: "France" },
      { name: "Endrick", position: "Centre-Forward", dateOfBirth: "2006-07-21", nationality: "Brazil" },
      { name: "Joselu", position: "Centre-Forward", dateOfBirth: "1990-03-27", nationality: "Spain" }
    ]
  },
  {
    id: 95,
    name: "FC Barcelona",
    shortName: "Barcelona",
    tla: "BAR",
    squad: [
      { name: "Marc-André ter Stegen", position: "Goalkeeper", dateOfBirth: "1992-04-30", nationality: "Germany" },
      { name: "Iñaki Peña", position: "Goalkeeper", dateOfBirth: "1999-03-02", nationality: "Spain" },
      { name: "Ronald Araújo", position: "Centre-Back", dateOfBirth: "1999-03-07", nationality: "Uruguay" },
      { name: "Andreas Christensen", position: "Centre-Back", dateOfBirth: "1996-04-10", nationality: "Denmark" },
      { name: "Koundé", position: "Centre-Back", dateOfBirth: "1998-11-12", nationality: "France" },
      { name: "João Cancelo", position: "Right-Back", dateOfBirth: "1994-05-27", nationality: "Portugal" },
      { name: "Alejandro Balde", position: "Left-Back", dateOfBirth: "2003-10-18", nationality: "Spain" },
      { name: "Oriol Romeu", position: "Defensive Midfield", dateOfBirth: "1991-09-24", nationality: "Spain" },
      { name: "Frenkie de Jong", position: "Central Midfield", dateOfBirth: "1997-05-12", nationality: "Netherlands" },
      { name: "İlkay Gündoğan", position: "Central Midfield", dateOfBirth: "1990-10-24", nationality: "Germany" },
      { name: "Pedri", position: "Central Midfield", dateOfBirth: "2002-11-25", nationality: "Spain" },
      { name: "Gavi", position: "Central Midfield", dateOfBirth: "2004-08-05", nationality: "Spain" },
      { name: "Raphinha", position: "Right Winger", dateOfBirth: "1996-12-14", nationality: "Brazil" },
      { name: "Lamine Yamal", position: "Right Winger", dateOfBirth: "2007-07-13", nationality: "Spain" },
      { name: "João Félix", position: "Left Winger", dateOfBirth: "1999-11-10", nationality: "Portugal" },
      { name: "Ferran Torres", position: "Left Winger", dateOfBirth: "2000-02-29", nationality: "Spain" },
      { name: "Robert Lewandowski", position: "Centre-Forward", dateOfBirth: "1988-08-21", nationality: "Poland" },
      { name: "Vitor Roque", position: "Centre-Forward", dateOfBirth: "2005-02-28", nationality: "Brazil" }
    ]
  },
  {
    id: 78,
    name: "Atlético Madrid",
    shortName: "Atlético Madrid",
    tla: "ATM",
    squad: [
      { name: "Jan Oblak", position: "Goalkeeper", dateOfBirth: "1993-01-07", nationality: "Slovenia" },
      { name: "Ivo Grbić", position: "Goalkeeper", dateOfBirth: "1996-01-18", nationality: "Croatia" },
      { name: "José María Giménez", position: "Centre-Back", dateOfBirth: "1995-01-20", nationality: "Uruguay" },
      { name: "Stefan Savić", position: "Centre-Back", dateOfBirth: "1991-01-08", nationality: "Montenegro" },
      { name: "Mario Hermoso", position: "Centre-Back", dateOfBirth: "1995-06-18", nationality: "Spain" },
      { name: "Axel Witsel", position: "Centre-Back", dateOfBirth: "1989-01-12", nationality: "Belgium" },
      { name: "Reinildo", position: "Left-Back", dateOfBirth: "1994-01-21", nationality: "Mozambique" },
      { name: "Marcos Llorente", position: "Right-Back", dateOfBirth: "1995-01-30", nationality: "Spain" },
      { name: "Nahuel Molina", position: "Right-Back", dateOfBirth: "1998-04-06", nationality: "Argentina" },
      { name: "Rodrigo De Paul", position: "Central Midfield", dateOfBirth: "1994-05-24", nationality: "Argentina" },
      { name: "Saúl Ñíguez", position: "Central Midfield", dateOfBirth: "1994-11-21", nationality: "Spain" },
      { name: "Koke", position: "Central Midfield", dateOfBirth: "1992-01-08", nationality: "Spain" },
      { name: "Thomas Lemar", position: "Left Winger", dateOfBirth: "1995-11-12", nationality: "France" },
      { name: "Yannick Carrasco", position: "Left Winger", dateOfBirth: "1993-09-04", nationality: "Belgium" },
      { name: "Antoine Griezmann", position: "Centre-Forward", dateOfBirth: "1991-03-21", nationality: "France" },
      { name: "Álvaro Morata", position: "Centre-Forward", dateOfBirth: "1992-10-23", nationality: "Spain" },
      { name: "Memphis Depay", position: "Centre-Forward", dateOfBirth: "1994-02-13", nationality: "Netherlands" }
    ]
  },
  {
    id: 81,
    name: "Athletic Club",
    shortName: "Athletic Club",
    tla: "ATH",
    squad: [
      { name: "Unai Simón", position: "Goalkeeper", dateOfBirth: "1997-06-11", nationality: "Spain" },
      { name: "Julen Agirrezabala", position: "Goalkeeper", dateOfBirth: "2001-12-26", nationality: "Spain" },
      { name: "Dani Vivian", position: "Centre-Back", dateOfBirth: "1999-07-05", nationality: "Spain" },
      { name: "Yeray Álvarez", position: "Centre-Back", dateOfBirth: "1995-01-24", nationality: "Spain" },
      { name: "Iñigo Martínez", position: "Centre-Back", dateOfBirth: "1991-05-17", nationality: "Spain" },
      { name: "Yuri Berchiche", position: "Left-Back", dateOfBirth: "1990-02-10", nationality: "Spain" },
      { name: "Óscar de Marcos", position: "Right-Back", dateOfBirth: "1989-04-14", nationality: "Spain" },
      { name: "Ander Herrera", position: "Central Midfield", dateOfBirth: "1989-08-14", nationality: "Spain" },
      { name: "Dani García", position: "Defensive Midfield", dateOfBirth: "1990-05-24", nationality: "Spain" },
      { name: "Mikel Vesga", position: "Central Midfield", dateOfBirth: "1993-05-08", nationality: "Spain" },
      { name: "Oihan Sancet", position: "Attacking Midfield", dateOfBirth: "2000-04-25", nationality: "Spain" },
      { name: "Iñaki Williams", position: "Right Winger", dateOfBirth: "1994-06-15", nationality: "Spain" },
      { name: "Nico Williams", position: "Left Winger", dateOfBirth: "2002-07-12", nationality: "Spain" },
      { name: "Gorka Guruzeta", position: "Centre-Forward", dateOfBirth: "1996-09-12", nationality: "Spain" },
      { name: "Asier Villalibre", position: "Centre-Forward", dateOfBirth: "1997-09-30", nationality: "Spain" }
    ]
  },
  {
    id: 89,
    name: "Real Sociedad",
    shortName: "Real Sociedad",
    tla: "RSO",
    squad: [
      { name: "Álex Remiro", position: "Goalkeeper", dateOfBirth: "1995-03-24", nationality: "Spain" },
      { name: "Gaizka Ayesa", position: "Goalkeeper", dateOfBirth: "2001-02-26", nationality: "Spain" },
      { name: "Robin Le Normand", position: "Centre-Back", dateOfBirth: "1996-11-11", nationality: "Spain" },
      { name: "Igor Zubeldia", position: "Centre-Back", dateOfBirth: "1997-03-30", nationality: "Spain" },
      { name: "Aritz Elustondo", position: "Centre-Back", dateOfBirth: "1994-03-28", nationality: "Spain" },
      { name: "Aihen Muñoz", position: "Left-Back", dateOfBirth: "1997-08-16", nationality: "Spain" },
      { name: "Hamari Traoré", position: "Right-Back", dateOfBirth: "1992-01-27", nationality: "Mali" },
      { name: "Martín Zubimendi", position: "Defensive Midfield", dateOfBirth: "1999-02-02", nationality: "Spain" },
      { name: "Mikel Merino", position: "Central Midfield", dateOfBirth: "1996-06-22", nationality: "Spain" },
      { name: "Brais Méndez", position: "Central Midfield", dateOfBirth: "1997-01-07", nationality: "Spain" },
      { name: "Takefusa Kubo", position: "Right Winger", dateOfBirth: "2001-06-04", nationality: "Japan" },
      { name: "Ander Barrenetxea", position: "Left Winger", dateOfBirth: "2001-12-27", nationality: "Spain" },
      { name: "Mikel Oyarzabal", position: "Left Winger", dateOfBirth: "1997-04-21", nationality: "Spain" },
      { name: "Umar Sadiq", position: "Centre-Forward", dateOfBirth: "1997-02-02", nationality: "Nigeria" },
      { name: "Carlos Fernández", position: "Centre-Forward", dateOfBirth: "1996-05-22", nationality: "Spain" }
    ]
  },
  {
    id: 87,
    name: "Sevilla FC",
    shortName: "Sevilla",
    tla: "SEV",
    squad: [
      { name: "Marko Dmitrović", position: "Goalkeeper", dateOfBirth: "1992-01-24", nationality: "Serbia" },
      { name: "Orjan Nyland", position: "Goalkeeper", dateOfBirth: "1990-09-10", nationality: "Norway" },
      { name: "Loïc Badé", position: "Centre-Back", dateOfBirth: "2000-04-11", nationality: "France" },
      { name: "Nemanja Gudelj", position: "Centre-Back", dateOfBirth: "1991-11-16", nationality: "Serbia" },
      { name: "Marcos Acuña", position: "Left-Back", dateOfBirth: "1991-10-28", nationality: "Argentina" },
      { name: "Jesús Navas", position: "Right-Back", dateOfBirth: "1985-11-21", nationality: "Spain" },
      { name: "Boubakary Soumaré", position: "Defensive Midfield", dateOfBirth: "1999-02-27", nationality: "France" },
      { name: "Joan Jordán", position: "Central Midfield", dateOfBirth: "1994-07-06", nationality: "Spain" },
      { name: "Óliver Torres", position: "Central Midfield", dateOfBirth: "1994-11-10", nationality: "Spain" },
      { name: "Lucas Ocampos", position: "Right Winger", dateOfBirth: "1994-07-11", nationality: "Argentina" },
      { name: "Adnan Januzaj", position: "Left Winger", dateOfBirth: "1995-02-05", nationality: "Belgium" },
      { name: "Dodi Lukébakio", position: "Right Winger", dateOfBirth: "1997-09-24", nationality: "Belgium" },
      { name: "Youssef En-Nesyri", position: "Centre-Forward", dateOfBirth: "1997-06-01", nationality: "Morocco" },
      { name: "Rafa Mir", position: "Centre-Forward", dateOfBirth: "1997-06-18", nationality: "Spain" }
    ]
  },
  {
    id: 90,
    name: "Real Betis",
    shortName: "Real Betis",
    tla: "BET",
    squad: [
      { name: "Claudio Bravo", position: "Goalkeeper", dateOfBirth: "1983-04-13", nationality: "Chile" },
      { name: "Rui Silva", position: "Goalkeeper", dateOfBirth: "1994-02-07", nationality: "Portugal" },
      { name: "Germán Pezzella", position: "Centre-Back", dateOfBirth: "1991-06-27", nationality: "Argentina" },
      { name: "Marc Bartra", position: "Centre-Back", dateOfBirth: "1991-01-15", nationality: "Spain" },
      { name: "Juan Miranda", position: "Left-Back", dateOfBirth: "2000-01-19", nationality: "Spain" },
      { name: "Héctor Bellerín", position: "Right-Back", dateOfBirth: "1995-03-19", nationality: "Spain" },
      { name: "Guido Rodríguez", position: "Defensive Midfield", dateOfBirth: "1994-04-12", nationality: "Argentina" },
      { name: "William Carvalho", position: "Central Midfield", dateOfBirth: "1992-04-07", nationality: "Portugal" },
      { name: "Nabil Fekir", position: "Attacking Midfield", dateOfBirth: "1993-07-18", nationality: "France" },
      { name: "Sergio Canales", position: "Central Midfield", dateOfBirth: "1991-02-16", nationality: "Spain" },
      { name: "Ayoze Pérez", position: "Right Winger", dateOfBirth: "1993-07-29", nationality: "Spain" },
      { name: "Luiz Henrique", position: "Left Winger", dateOfBirth: "2001-12-02", nationality: "Brazil" },
      { name: "Borja Iglesias", position: "Centre-Forward", dateOfBirth: "1993-01-17", nationality: "Spain" },
      { name: "Willian José", position: "Centre-Forward", dateOfBirth: "1991-11-23", nationality: "Brazil" }
    ]
  },
  {
    id: 82,
    name: "Getafe CF",
    shortName: "Getafe",
    tla: "GET",
    squad: [
      { name: "David Soria", position: "Goalkeeper", dateOfBirth: "1993-04-04", nationality: "Spain" },
      { name: "Daniel Fuzato", position: "Goalkeeper", dateOfBirth: "1997-07-04", nationality: "Brazil" },
      { name: "Dakonam", position: "Centre-Back", dateOfBirth: "1991-07-31", nationality: "Togo" },
      { name: "Stefan Mitrović", position: "Centre-Back", dateOfBirth: "1990-05-22", nationality: "Serbia" },
      { name: "Omar Alderete", position: "Centre-Back", dateOfBirth: "1996-12-26", nationality: "Paraguay" },
      { name: "Mathías Olivera", position: "Left-Back", dateOfBirth: "1997-10-31", nationality: "Uruguay" },
      { name: "Damián Suárez", position: "Right-Back", dateOfBirth: "1988-04-27", nationality: "Uruguay" },
      { name: "Nemanja Maksimović", position: "Defensive Midfield", dateOfBirth: "1995-01-26", nationality: "Serbia" },
      { name: "Mauro Arambarri", position: "Central Midfield", dateOfBirth: "1995-09-30", nationality: "Uruguay" },
      { name: "Carles Aleñá", position: "Central Midfield", dateOfBirth: "1998-01-05", nationality: "Spain" },
      { name: "Jaime Mata", position: "Centre-Forward", dateOfBirth: "1988-10-24", nationality: "Spain" },
      { name: "Enes Ünal", position: "Centre-Forward", dateOfBirth: "1997-05-10", nationality: "Turkey" },
      { name: "Mason Greenwood", position: "Right Winger", dateOfBirth: "2001-10-01", nationality: "England" },
      { name: "Juanmi Latasa", position: "Centre-Forward", dateOfBirth: "2001-03-23", nationality: "Spain" }
    ]
  },
  {
    id: 94,
    name: "Villarreal CF",
    shortName: "Villarreal",
    tla: "VIL",
    squad: [
      { name: "Pepe Reina", position: "Goalkeeper", dateOfBirth: "1982-08-31", nationality: "Spain" },
      { name: "Filip Jörgensen", position: "Goalkeeper", dateOfBirth: "2002-04-16", nationality: "Denmark" },
      { name: "Raúl Albiol", position: "Centre-Back", dateOfBirth: "1985-09-04", nationality: "Spain" },
      { name: "Pau Torres", position: "Centre-Back", dateOfBirth: "1997-01-16", nationality: "Spain" },
      { name: "Aïssa Mandi", position: "Centre-Back", dateOfBirth: "1991-10-22", nationality: "Algeria" },
      { name: "Alfonso Pedraza", position: "Left-Back", dateOfBirth: "1996-04-09", nationality: "Spain" },
      { name: "Juan Foyth", position: "Right-Back", dateOfBirth: "1998-01-12", nationality: "Argentina" },
      { name: "Dani Parejo", position: "Central Midfield", dateOfBirth: "1989-04-16", nationality: "Spain" },
      { name: "Étienne Capoue", position: "Defensive Midfield", dateOfBirth: "1988-07-11", nationality: "France" },
      { name: "Manu Trigueros", position: "Central Midfield", dateOfBirth: "1991-10-17", nationality: "Spain" },
      { name: "Alex Baena", position: "Left Winger", dateOfBirth: "2001-07-20", nationality: "Spain" },
      { name: "Yéremy Pino", position: "Right Winger", dateOfBirth: "2002-10-20", nationality: "Spain" },
      { name: "Gerard Moreno", position: "Centre-Forward", dateOfBirth: "1992-04-07", nationality: "Spain" },
      { name: "José Luis Morales", position: "Centre-Forward", dateOfBirth: "1987-07-23", nationality: "Spain" }
    ]
  }
];

async function addLaLigaPlayers() {
  try {
    const players = [];
    
    // Extract players from each team
    laLigaTeams.forEach(team => {
      team.squad.forEach(player => {
        // Calculate age from date of birth
        const birthDate = new Date(player.dateOfBirth);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const actualAge = monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate()) 
          ? age - 1 
          : age;
        
        // Map positions to standard format
        let position = player.position;
        if (position === "Goalkeeper") position = "GK";
        else if (position === "Centre-Back") position = "CB";
        else if (position === "Left-Back") position = "LB";
        else if (position === "Right-Back") position = "RB";
        else if (position === "Defensive Midfield") position = "CDM";
        else if (position === "Central Midfield") position = "CM";
        else if (position === "Attacking Midfield") position = "CAM";
        else if (position === "Left Winger") position = "LW";
        else if (position === "Right Winger") position = "RW";
        else if (position === "Centre-Forward") position = "ST";
        
        players.push({
          name: player.name,
          age: actualAge,
          nationality: player.nationality,
          position: position,
          team: team.name
        });
      });
    });
    
    console.log(`Found ${players.length} players from ${laLigaTeams.length} La Liga teams`);
    
    // Insert players into Supabase
    const { data: insertedPlayers, error } = await supabase
      .from('Players')
      .insert(players)
      .select();
    
    if (error) {
      console.error('Error inserting players:', error);
      return;
    }
    
    console.log(`Successfully inserted ${insertedPlayers.length} La Liga players into the database`);
    
    // Log some sample players
    console.log('\nSample La Liga players added:');
    insertedPlayers.slice(0, 10).forEach(player => {
      console.log(`- ${player.name} (${player.age} years, ${player.position}, ${player.team})`);
    });
    
    // Save data to JSON file for future reference
    const dataToSave = {
      count: players.length,
      competition: {
        id: 2014,
        name: "La Liga",
        code: "PD",
        type: "LEAGUE"
      },
      teams: laLigaTeams
    };
    
    fs.writeFileSync('la_liga_teams.json', JSON.stringify(dataToSave, null, 2));
    console.log('\nLa Liga data saved to la_liga_teams.json');
    
  } catch (error) {
    console.error('Error processing La Liga data:', error);
  }
}

// Run the script
addLaLigaPlayers();
