import fs from 'fs';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://totegtypobhllztfuyit.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdGVndHlwb2JobGx6dGZ1eWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE5NDE1MTYsImV4cCI6MjA2NzUxNzUxNn0.gkIjhso4vH8IvgOiJX23cCsBfxmVFzrpyWmM15Y2hcQ";

const supabase = createClient(supabaseUrl, supabaseKey);

const serieATeams = [
  {
    name: "AC Milan",
    squad: [
      { name: "Mike Maignan", position: "Goalkeeper", nationality: "France", dateOfBirth: "1995-07-03" },
      { name: "Theo Hernández", position: "Left-Back", nationality: "France", dateOfBirth: "1997-10-06" },
      { name: "Fikayo Tomori", position: "Centre-Back", nationality: "England", dateOfBirth: "1997-12-19" },
      { name: "Matteo Gabbia", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1999-10-21" },
      { name: "Davide Calabria", position: "Right-Back", nationality: "Italy", dateOfBirth: "1996-12-06" },
      { name: "Tijjani Reijnders", position: "Midfielder", nationality: "Netherlands", dateOfBirth: "1998-07-29" },
      { name: "Youssouf Fofana", position: "Midfielder", nationality: "France", dateOfBirth: "1999-01-10" },
      { name: "Christian Pulisic", position: "Winger", nationality: "USA", dateOfBirth: "1998-09-18" },
      { name: "Rafael Leão", position: "Left Winger", nationality: "Portugal", dateOfBirth: "1999-06-10" },
      { name: "Álvaro Morata", position: "Striker", nationality: "Spain", dateOfBirth: "1992-10-23" },
      { name: "Tammy Abraham", position: "Striker", nationality: "England", dateOfBirth: "1997-10-02" }
    ]
  },
  {
    name: "Inter Milan",
    squad: [
      { name: "Yann Sommer", position: "Goalkeeper", nationality: "Switzerland", dateOfBirth: "1988-12-17" },
      { name: "Alessandro Bastoni", position: "Left-Back", nationality: "Italy", dateOfBirth: "1999-04-13" },
      { name: "Stefan de Vrij", position: "Centre-Back", nationality: "Netherlands", dateOfBirth: "1992-02-05" },
      { name: "Francesco Acerbi", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1988-02-10" },
      { name: "Denzel Dumfries", position: "Right-Back", nationality: "Netherlands", dateOfBirth: "1996-04-18" },
      { name: "Nicolò Barella", position: "Midfielder", nationality: "Italy", dateOfBirth: "1997-02-07" },
      { name: "Hakan Çalhanoğlu", position: "Midfielder", nationality: "Turkey", dateOfBirth: "1994-02-08" },
      { name: "Henrikh Mkhitaryan", position: "Midfielder", nationality: "Armenia", dateOfBirth: "1989-01-21" },
      { name: "Federico Dimarco", position: "Left Winger", nationality: "Italy", dateOfBirth: "1997-11-10" },
      { name: "Lautaro Martínez", position: "Striker", nationality: "Argentina", dateOfBirth: "1997-08-22" },
      { name: "Marcus Thuram", position: "Striker", nationality: "France", dateOfBirth: "1997-08-06" }
    ]
  },
  {
    name: "Juventus",
    squad: [
      { name: "Michele Di Gregorio", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1997-07-18" },
      { name: "Andrea Cambiaso", position: "Left-Back", nationality: "Italy", dateOfBirth: "2000-02-01" },
      { name: "Gleison Bremer", position: "Centre-Back", nationality: "Brazil", dateOfBirth: "1997-03-18" },
      { name: "Federico Gatti", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1998-06-24" },
      { name: "Juan Cuadrado", position: "Right-Back", nationality: "Colombia", dateOfBirth: "1988-05-26" },
      { name: "Manuel Locatelli", position: "Midfielder", nationality: "Italy", dateOfBirth: "1998-01-08" },
      { name: "Adrien Rabiot", position: "Midfielder", nationality: "France", dateOfBirth: "1995-04-03" },
      { name: "Weston McKennie", position: "Midfielder", nationality: "USA", dateOfBirth: "1998-08-28" },
      { name: "Kenan Yıldız", position: "Left Winger", nationality: "Turkey", dateOfBirth: "2005-05-04" },
      { name: "Dušan Vlahović", position: "Striker", nationality: "Serbia", dateOfBirth: "2000-01-28" },
      { name: "Federico Chiesa", position: "Right Winger", nationality: "Italy", dateOfBirth: "1997-10-25" }
    ]
  },
  {
    name: "SSC Napoli",
    squad: [
      { name: "Alex Meret", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1997-03-22" },
      { name: "Mathías Olivera", position: "Left-Back", nationality: "Uruguay", dateOfBirth: "1997-10-31" },
      { name: "Amir Rrahmani", position: "Centre-Back", nationality: "Kosovo", dateOfBirth: "1994-02-24" },
      { name: "Alessandro Buongiorno", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1999-06-06" },
      { name: "Giovanni Di Lorenzo", position: "Right-Back", nationality: "Italy", dateOfBirth: "1993-08-04" },
      { name: "Stanislav Lobotka", position: "Midfielder", nationality: "Slovakia", dateOfBirth: "1994-11-25" },
      { name: "Frank Anguissa", position: "Midfielder", nationality: "Cameroon", dateOfBirth: "1995-11-16" },
      { name: "Scott McTominay", position: "Midfielder", nationality: "Scotland", dateOfBirth: "1996-12-08" },
      { name: "Khvicha Kvaratskhelia", position: "Left Winger", nationality: "Georgia", dateOfBirth: "2001-02-12" },
      { name: "Romelu Lukaku", position: "Striker", nationality: "Belgium", dateOfBirth: "1993-05-13" },
      { name: "Matteo Politano", position: "Right Winger", nationality: "Italy", dateOfBirth: "1993-08-03" }
    ]
  },
  {
    name: "AS Roma",
    squad: [
      { name: "Mile Svilar", position: "Goalkeeper", nationality: "Belgium", dateOfBirth: "1999-08-27" },
      { name: "Angeliño", position: "Left-Back", nationality: "Spain", dateOfBirth: "1997-01-04" },
      { name: "Gianluca Mancini", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1996-04-17" },
      { name: "Evan Ndicka", position: "Centre-Back", nationality: "France", dateOfBirth: "1999-08-20" },
      { name: "Zeki Çelik", position: "Right-Back", nationality: "Turkey", dateOfBirth: "1997-02-24" },
      { name: "Lorenzo Pellegrini", position: "Midfielder", nationality: "Italy", dateOfBirth: "1996-06-19" },
      { name: "Leandro Paredes", position: "Midfielder", nationality: "Argentina", dateOfBirth: "1994-06-29" },
      { name: "Niccolò Pisilli", position: "Midfielder", nationality: "Italy", dateOfBirth: "2004-09-15" },
      { name: "Paulo Dybala", position: "Attacking Midfielder", nationality: "Argentina", dateOfBirth: "1993-11-15" },
      { name: "Artem Dovbyk", position: "Striker", nationality: "Ukraine", dateOfBirth: "1997-06-21" },
      { name: "Stephan El Shaarawy", position: "Left Winger", nationality: "Italy", dateOfBirth: "1992-10-27" }
    ]
  },
  {
    name: "Lazio",
    squad: [
      { name: "Ivan Provedel", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1994-03-17" },
      { name: "Nuno Tavares", position: "Left-Back", nationality: "Portugal", dateOfBirth: "2000-01-26" },
      { name: "Patric", position: "Centre-Back", nationality: "Spain", dateOfBirth: "1993-04-17" },
      { name: "Alessio Romagnoli", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1995-01-12" },
      { name: "Adam Marušić", position: "Right-Back", nationality: "Montenegro", dateOfBirth: "1992-10-17" },
      { name: "Mattéo Guendouzi", position: "Midfielder", nationality: "France", dateOfBirth: "1999-04-14" },
      { name: "Nicolò Rovella", position: "Midfielder", nationality: "Italy", dateOfBirth: "2001-12-04" },
      { name: "Matías Vecino", position: "Midfielder", nationality: "Uruguay", dateOfBirth: "1991-08-24" },
      { name: "Felipe Anderson", position: "Right Winger", nationality: "Brazil", dateOfBirth: "1993-04-15" },
      { name: "Ciro Immobile", position: "Striker", nationality: "Italy", dateOfBirth: "1990-02-20" },
      { name: "Pedro", position: "Left Winger", nationality: "Spain", dateOfBirth: "1987-07-28" }
    ]
  },
  {
    name: "Atalanta BC",
    squad: [
      { name: "Marco Carnesecchi", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "2000-07-01" },
      { name: "Matteo Ruggeri", position: "Left-Back", nationality: "Italy", dateOfBirth: "2002-07-17" },
      { name: "Isak Hien", position: "Centre-Back", nationality: "Sweden", dateOfBirth: "1999-01-24" },
      { name: "Berat Djimsiti", position: "Centre-Back", nationality: "Albania", dateOfBirth: "1993-02-19" },
      { name: "Davide Zappacosta", position: "Right-Back", nationality: "Italy", dateOfBirth: "1992-06-11" },
      { name: "Éderson", position: "Midfielder", nationality: "Brazil", dateOfBirth: "1999-01-07" },
      { name: "Marten de Roon", position: "Midfielder", nationality: "Netherlands", dateOfBirth: "1991-03-29" },
      { name: "Teun Koopmeiners", position: "Midfielder", nationality: "Netherlands", dateOfBirth: "1998-02-28" },
      { name: "Ademola Lookman", position: "Left Winger", nationality: "Nigeria", dateOfBirth: "1997-10-20" },
      { name: "Mateo Retegui", position: "Striker", nationality: "Italy", dateOfBirth: "1999-04-29" },
      { name: "Charles De Ketelaere", position: "Attacking Midfielder", nationality: "Belgium", dateOfBirth: "2001-03-10" }
    ]
  },
  {
    name: "Fiorentina",
    squad: [
      { name: "David de Gea", position: "Goalkeeper", nationality: "Spain", dateOfBirth: "1990-11-07" },
      { name: "Robin Gosens", position: "Left-Back", nationality: "Germany", dateOfBirth: "1994-07-05" },
      { name: "Luca Ranieri", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1999-03-28" },
      { name: "Pietro Comuzzo", position: "Centre-Back", nationality: "Italy", dateOfBirth: "2005-02-08" },
      { name: "Dodô", position: "Right-Back", nationality: "Brazil", dateOfBirth: "1998-11-19" },
      { name: "Yacine Adli", position: "Midfielder", nationality: "France", dateOfBirth: "2000-07-29" },
      { name: "Danilo Cataldi", position: "Midfielder", nationality: "Italy", dateOfBirth: "1994-08-06" },
      { name: "Lucas Beltrán", position: "Attacking Midfielder", nationality: "Argentina", dateOfBirth: "2001-06-29" },
      { name: "Andrea Colpani", position: "Right Winger", nationality: "Italy", dateOfBirth: "1999-03-08" },
      { name: "Moise Kean", position: "Striker", nationality: "Italy", dateOfBirth: "2000-02-28" },
      { name: "Riccardo Sottil", position: "Left Winger", nationality: "Italy", dateOfBirth: "1999-06-03" }
    ]
  },
  {
    name: "Bologna FC",
    squad: [
      { name: "Łukasz Skorupski", position: "Goalkeeper", nationality: "Poland", dateOfBirth: "1991-05-05" },
      { name: "Juan Miranda", position: "Left-Back", nationality: "Spain", dateOfBirth: "2000-01-19" },
      { name: "Jhon Lucumí", position: "Centre-Back", nationality: "Colombia", dateOfBirth: "1998-06-26" },
      { name: "Sam Beukema", position: "Centre-Back", nationality: "Netherlands", dateOfBirth: "1998-11-20" },
      { name: "Lorenzo De Silvestri", position: "Right-Back", nationality: "Italy", dateOfBirth: "1988-05-23" },
      { name: "Remo Freuler", position: "Midfielder", nationality: "Switzerland", dateOfBirth: "1992-04-15" },
      { name: "Lewis Ferguson", position: "Midfielder", nationality: "Scotland", dateOfBirth: "1999-07-24" },
      { name: "Nikola Moro", position: "Midfielder", nationality: "Croatia", dateOfBirth: "1998-01-10" },
      { name: "Riccardo Orsolini", position: "Right Winger", nationality: "Italy", dateOfBirth: "1997-01-24" },
      { name: "Santiago Castro", position: "Striker", nationality: "Argentina", dateOfBirth: "2004-07-29" },
      { name: "Dan Ndoye", position: "Left Winger", nationality: "Switzerland", dateOfBirth: "2000-10-25" }
    ]
  },
  {
    name: "Torino FC",
    squad: [
      { name: "Vanja Milinković-Savić", position: "Goalkeeper", nationality: "Serbia", dateOfBirth: "1997-02-20" },
      { name: "Mergim Vojvoda", position: "Left-Back", nationality: "Kosovo", dateOfBirth: "1995-02-01" },
      { name: "Saúl Coco", position: "Centre-Back", nationality: "Equatorial Guinea", dateOfBirth: "1999-04-09" },
      { name: "Alessandro Buongiorno", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1999-06-06" },
      { name: "Valentino Lazaro", position: "Right-Back", nationality: "Austria", dateOfBirth: "1996-03-24" },
      { name: "Samuele Ricci", position: "Midfielder", nationality: "Italy", dateOfBirth: "2001-08-21" },
      { name: "Ivan Ilić", position: "Midfielder", nationality: "Serbia", dateOfBirth: "2001-03-17" },
      { name: "Karol Linetty", position: "Midfielder", nationality: "Poland", dateOfBirth: "1995-02-02" },
      { name: "Yann Karamoh", position: "Right Winger", nationality: "France", dateOfBirth: "1998-07-08" },
      { name: "Antonio Sanabria", position: "Striker", nationality: "Paraguay", dateOfBirth: "1996-03-04" },
      { name: "Ché Adams", position: "Striker", nationality: "Scotland", dateOfBirth: "1996-07-13" }
    ]
  },
  {
    name: "Udinese",
    squad: [
      { name: "Maduka Okoye", position: "Goalkeeper", nationality: "Nigeria", dateOfBirth: "1999-08-28" },
      { name: "Hassane Kamara", position: "Left-Back", nationality: "France", dateOfBirth: "1994-03-05" },
      { name: "Jaka Bijol", position: "Centre-Back", nationality: "Slovenia", dateOfBirth: "1999-02-05" },
      { name: "Lautaro Giannetti", position: "Centre-Back", nationality: "Argentina", dateOfBirth: "1994-04-24" },
      { name: "Kingsley Ehizibue", position: "Right-Back", nationality: "Nigeria", dateOfBirth: "1995-05-25" },
      { name: "Jesper Karlström", position: "Midfielder", nationality: "Sweden", dateOfBirth: "1998-06-08" },
      { name: "Sandi Lovric", position: "Midfielder", nationality: "Slovenia", dateOfBirth: "1998-04-07" },
      { name: "Martin Payero", position: "Midfielder", nationality: "Argentina", dateOfBirth: "1998-07-11" },
      { name: "Florian Thauvin", position: "Right Winger", nationality: "France", dateOfBirth: "1993-01-26" },
      { name: "Lorenzo Lucca", position: "Striker", nationality: "Italy", dateOfBirth: "2000-09-10" },
      { name: "Keinan Davis", position: "Striker", nationality: "England", dateOfBirth: "1998-02-13" }
    ]
  },
  {
    name: "Parma FC",
    squad: [
      { name: "Zion Suzuki", position: "Goalkeeper", nationality: "Japan", dateOfBirth: "2002-08-21" },
      { name: "Emanuele Valeri", position: "Left-Back", nationality: "Italy", dateOfBirth: "1994-09-18" },
      { name: "Botond Balogh", position: "Centre-Back", nationality: "Hungary", dateOfBirth: "1999-01-18" },
      { name: "Alessandro Circati", position: "Centre-Back", nationality: "Italy", dateOfBirth: "2003-05-17" },
      { name: "Woyo Coulibaly", position: "Right-Back", nationality: "Mali", dateOfBirth: "2004-01-15" },
      { name: "Hernani", position: "Midfielder", nationality: "Brazil", dateOfBirth: "1994-03-27" },
      { name: "Mandela Keita", position: "Midfielder", nationality: "Belgium", dateOfBirth: "2000-01-13" },
      { name: "Simon Sohm", position: "Midfielder", nationality: "Switzerland", dateOfBirth: "1999-03-11" },
      { name: "Dennis Man", position: "Right Winger", nationality: "Romania", dateOfBirth: "1998-08-08" },
      { name: "Ange-Yoan Bonny", position: "Striker", nationality: "France", dateOfBirth: "2003-01-05" },
      { name: "Valentin Mihaila", position: "Left Winger", nationality: "Romania", dateOfBirth: "2000-02-02" }
    ]
  },
  {
    name: "Genoa CFC",
    squad: [
      { name: "Pierluigi Gollini", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1995-03-18" },
      { name: "Aaron Martin", position: "Left-Back", nationality: "Spain", dateOfBirth: "1997-04-08" },
      { name: "Johan Vásquez", position: "Centre-Back", nationality: "Mexico", dateOfBirth: "1998-10-22" },
      { name: "Alessandro Vogliacco", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1998-05-07" },
      { name: "Stefano Sabelli", position: "Right-Back", nationality: "Italy", dateOfBirth: "1993-01-31" },
      { name: "Morten Frendrup", position: "Midfielder", nationality: "Denmark", dateOfBirth: "2001-04-07" },
      { name: "Milan Badelj", position: "Midfielder", nationality: "Croatia", dateOfBirth: "1989-02-25" },
      { name: "Kevin Strootman", position: "Midfielder", nationality: "Netherlands", dateOfBirth: "1990-02-13" },
      { name: "Albert Gudmundsson", position: "Attacking Midfielder", nationality: "Iceland", dateOfBirth: "1997-06-15" },
      { name: "Andrea Pinamonti", position: "Striker", nationality: "Italy", dateOfBirth: "1999-05-19" },
      { name: "Vitinha", position: "Left Winger", nationality: "Portugal", dateOfBirth: "2000-02-13" }
    ]
  },
  {
    name: "Empoli FC",
    squad: [
      { name: "Devis Vásquez", position: "Goalkeeper", nationality: "Colombia", dateOfBirth: "1998-05-15" },
      { name: "Giuseppe Pezzella", position: "Left-Back", nationality: "Italy", dateOfBirth: "1997-11-29" },
      { name: "Ardian Ismajli", position: "Centre-Back", nationality: "Albania", dateOfBirth: "1996-02-28" },
      { name: "Sebastiano Luperto", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1996-09-06" },
      { name: "Emmanuel Gyasi", position: "Right-Back", nationality: "Ghana", dateOfBirth: "1994-01-11" },
      { name: "Youssef Maleh", position: "Midfielder", nationality: "Morocco", dateOfBirth: "1998-09-28" },
      { name: "Alberto Grassi", position: "Midfielder", nationality: "Italy", dateOfBirth: "1995-03-07" },
      { name: "Faustino Anjorin", position: "Midfielder", nationality: "England", dateOfBirth: "2001-11-20" },
      { name: "Liam Henderson", position: "Midfielder", nationality: "Scotland", dateOfBirth: "1996-04-25" },
      { name: "Pietro Pellegri", position: "Striker", nationality: "Italy", dateOfBirth: "2001-03-15" },
      { name: "Lorenzo Colombo", position: "Striker", nationality: "Italy", dateOfBirth: "2002-03-07" }
    ]
  },
  {
    name: "Hellas Verona",
    squad: [
      { name: "Lorenzo Montipò", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1996-01-22" },
      { name: "Darko Lazović", position: "Left-Back", nationality: "Serbia", dateOfBirth: "1990-09-15" },
      { name: "Pawel Dawidowicz", position: "Centre-Back", nationality: "Poland", dateOfBirth: "1995-05-20" },
      { name: "Diego Coppola", position: "Centre-Back", nationality: "Italy", dateOfBirth: "2001-04-15" },
      { name: "Jackson Tchatchoua", position: "Right-Back", nationality: "Belgium", dateOfBirth: "2001-09-09" },
      { name: "Ondrej Duda", position: "Midfielder", nationality: "Slovakia", dateOfBirth: "1994-12-05" },
      { name: "Reda Belahyane", position: "Midfielder", nationality: "Morocco", dateOfBirth: "2004-06-10" },
      { name: "Tomáš Suslov", position: "Midfielder", nationality: "Slovakia", dateOfBirth: "2002-06-07" },
      { name: "Dailon Livramento", position: "Right Winger", nationality: "Cape Verde", dateOfBirth: "2000-02-29" },
      { name: "Casper Tengstedt", position: "Striker", nationality: "Denmark", dateOfBirth: "2000-07-14" },
      { name: "Grigoris Kastanos", position: "Attacking Midfielder", nationality: "Cyprus", dateOfBirth: "1998-01-30" }
    ]
  },
  {
    name: "Cagliari Calcio",
    squad: [
      { name: "Simone Scuffet", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1996-05-31" },
      { name: "Tommaso Augello", position: "Left-Back", nationality: "Italy", dateOfBirth: "1994-09-26" },
      { name: "Sebastiano Luperto", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1996-09-06" },
      { name: "Yerry Mina", position: "Centre-Back", nationality: "Colombia", dateOfBirth: "1994-09-23" },
      { name: "Gabriele Zappa", position: "Right-Back", nationality: "Italy", dateOfBirth: "1999-06-13" },
      { name: "Razvan Marin", position: "Midfielder", nationality: "Romania", dateOfBirth: "1996-05-23" },
      { name: "Antoine Makoumbou", position: "Midfielder", nationality: "France", dateOfBirth: "1998-02-24" },
      { name: "Matteo Prati", position: "Midfielder", nationality: "Italy", dateOfBirth: "2000-08-19" },
      { name: "Zito Luvumbo", position: "Right Winger", nationality: "Angola", dateOfBirth: "2002-07-23" },
      { name: "Roberto Piccoli", position: "Striker", nationality: "Italy", dateOfBirth: "2001-07-27" },
      { name: "Gianluca Gaetano", position: "Attacking Midfielder", nationality: "Italy", dateOfBirth: "2000-05-05" }
    ]
  },
  {
    name: "Como 1907",
    squad: [
      { name: "Emil Audero", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1997-01-18" },
      { name: "Alberto Moreno", position: "Left-Back", nationality: "Spain", dateOfBirth: "1992-07-05" },
      { name: "Marc Kempf", position: "Centre-Back", nationality: "Germany", dateOfBirth: "1995-01-28" },
      { name: "Federico Barba", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1993-10-05" },
      { name: "Ignace Van Der Brempt", position: "Right-Back", nationality: "Belgium", dateOfBirth: "2002-02-15" },
      { name: "Nico Paz", position: "Midfielder", nationality: "Argentina", dateOfBirth: "2004-09-19" },
      { name: "Sergi Roberto", position: "Midfielder", nationality: "Spain", dateOfBirth: "1992-02-07" },
      { name: "Yannik Engelhardt", position: "Midfielder", nationality: "Germany", dateOfBirth: "2001-09-21" },
      { name: "Gabriel Strefezza", position: "Right Winger", nationality: "Brazil", dateOfBirth: "1997-01-24" },
      { name: "Patrick Cutrone", position: "Striker", nationality: "Italy", dateOfBirth: "1998-01-03" },
      { name: "Alieu Fadera", position: "Left Winger", nationality: "Gambia", dateOfBirth: "2001-12-31" }
    ]
  },
  {
    name: "Lecce",
    squad: [
      { name: "Wladimiro Falcone", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1995-06-04" },
      { name: "Antonino Gallo", position: "Left-Back", nationality: "Italy", dateOfBirth: "1998-02-21" },
      { name: "Kialonda Gaspar", position: "Centre-Back", nationality: "Angola", dateOfBirth: "1997-01-05" },
      { name: "Federico Baschirotto", position: "Centre-Back", nationality: "Italy", dateOfBirth: "1996-02-08" },
      { name: "Valentin Gendrey", position: "Right-Back", nationality: "France", dateOfBirth: "2000-01-07" },
      { name: "Ylber Ramadani", position: "Midfielder", nationality: "Albania", dateOfBirth: "1996-05-21" },
      { name: "Hamza Rafia", position: "Midfielder", nationality: "Tunisia", dateOfBirth: "1999-01-12" },
      { name: "Lassana Coulibaly", position: "Midfielder", nationality: "Mali", dateOfBirth: "1996-01-07" },
      { name: "Lameck Banda", position: "Left Winger", nationality: "Zambia", dateOfBirth: "2001-12-29" },
      { name: "Nikola Krstović", position: "Striker", nationality: "Montenegro", dateOfBirth: "2000-04-05" },
      { name: "Santiago Pierotti", position: "Right Winger", nationality: "Argentina", dateOfBirth: "2001-01-15" }
    ]
  },
  {
    name: "Venezia FC",
    squad: [
      { name: "Filip Stanković", position: "Goalkeeper", nationality: "Serbia", dateOfBirth: "2002-10-25" },
      { name: "Ridgeciano Haps", position: "Left-Back", nationality: "Suriname", dateOfBirth: "1993-06-12" },
      { name: "Jay Idzes", position: "Centre-Back", nationality: "Indonesia", dateOfBirth: "2000-05-10" },
      { name: "Michael Svoboda", position: "Centre-Back", nationality: "Austria", dateOfBirth: "1998-05-17" },
      { name: "Antonio Candela", position: "Right-Back", nationality: "France", dateOfBirth: "1998-09-07" },
      { name: "Hans Nicolussi Caviglia", position: "Midfielder", nationality: "Italy", dateOfBirth: "2000-01-24" },
      { name: "Alfred Duncan", position: "Midfielder", nationality: "Ghana", dateOfBirth: "1993-03-10" },
      { name: "Mikael Ellertsson", position: "Midfielder", nationality: "Iceland", dateOfBirth: "1999-07-15" },
      { name: "Gaetano Oristanio", position: "Right Winger", nationality: "Italy", dateOfBirth: "2002-11-24" },
      { name: "Joel Pohjanpalo", position: "Striker", nationality: "Finland", dateOfBirth: "1994-09-13" },
      { name: "Francesco Zampano", position: "Left Winger", nationality: "Italy", dateOfBirth: "1993-09-27" }
    ]
  },
  {
    name: "AC Monza",
    squad: [
      { name: "Michele Di Gregorio", position: "Goalkeeper", nationality: "Italy", dateOfBirth: "1997-07-18" },
      { name: "Armando Izzo", position: "Left-Back", nationality: "Italy", dateOfBirth: "1992-03-02" },
      { name: "Pablo Marí", position: "Centre-Back", nationality: "Spain", dateOfBirth: "1993-08-31" },
      { name: "Andrea Carboni", position: "Centre-Back", nationality: "Italy", dateOfBirth: "2001-08-21" },
      { name: "Pedro Pereira", position: "Right-Back", nationality: "Portugal", dateOfBirth: "1998-02-15" },
      { name: "Warren Bondo", position: "Midfielder", nationality: "France", dateOfBirth: "2003-10-06" },
      { name: "Matteo Pessina", position: "Midfielder", nationality: "Italy", dateOfBirth: "1997-04-21" },
      { name: "Alessandro Bianco", position: "Midfielder", nationality: "Italy", dateOfBirth: "2002-02-28" },
      { name: "Dany Mota", position: "Right Winger", nationality: "Portugal", dateOfBirth: "1998-10-11" },
      { name: "Milan Djuric", position: "Striker", nationality: "Bosnia and Herzegovina", dateOfBirth: "1990-01-01" },
      { name: "Giorgos Kyriakopoulos", position: "Left Winger", nationality: "Greece", dateOfBirth: "1996-02-05" }
    ]
  }
];

// Function to calculate age based on birth date
function calculateAge(dateOfBirth) {
  const birthDate = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
}

// Function to map positions to standard format
function mapPosition(position) {
  const positionMap = {
    'Goalkeeper': 'GK',
    'Left-Back': 'LB',
    'Centre-Back': 'CB',
    'Right-Back': 'RB',
    'Midfielder': 'CM',
    'Left Winger': 'LW',
    'Right Winger': 'RW',
    'Winger': 'LW',
    'Attacking Midfielder': 'CAM',
    'Striker': 'ST'
  };
  
  return positionMap[position] || position;
}

async function addSerieAPlayers() {
  try {
    const players = [];

    serieATeams.forEach(team => {
      team.squad.forEach(player => {
        const actualAge = calculateAge(player.dateOfBirth);
        const position = mapPosition(player.position);
        
        players.push({
          name: player.name,
          age: actualAge,
          nationality: player.nationality,
          position: position,
          team: team.name,
          league: "Serie A"
        });
      });
    });

    console.log(`Prepared ${players.length} Serie A players for insertion`);

    // Insert players into Supabase
    const { data, error } = await supabase
      .from('Players')
      .insert(players)
      .select();

    if (error) {
      console.error('Error inserting players:', error);
      return;
    }

    console.log(`Successfully added ${data.length} Serie A players to the database`);

    // Save data to JSON file for reference
    const serieAData = {
      league: "Serie A",
      teams: serieATeams.map(team => ({
        ...team,
        squad: team.squad.map(player => ({
          ...player,
          age: calculateAge(player.dateOfBirth),
          position: mapPosition(player.position)
        }))
      }))
    };

    fs.writeFileSync('serie_a_teams.json', JSON.stringify(serieAData, null, 2));
    console.log('Serie A data saved to serie_a_teams.json');

  } catch (error) {
    console.error('Error in addSerieAPlayers:', error);
  }
}

addSerieAPlayers();
