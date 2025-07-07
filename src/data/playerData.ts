
export interface Player {
  id: number;
  name: string;
  age: number;
  position: string;
  club: string;
  league: string;
  nationality: string;
  overallRating: number;
  marketValue: string;
  goals: number;
  assists: number;
  image: string;
  strengths: string[];
}

export const playerData: Player[] = [
  {
    id: 1,
    name: "Marcus Silva",
    age: 22,
    position: "ST",
    club: "Manchester City",
    league: "Premier League",
    nationality: "Brazil",
    overallRating: 87,
    marketValue: "€85M",
    goals: 28,
    assists: 12,
    image: "/placeholder.svg",
    strengths: ["Pace", "Finishing", "Dribbling", "Movement"]
  },
  {
    id: 2,
    name: "Alessandro Romano",
    age: 25,
    position: "CM",
    club: "AC Milan",
    league: "Serie A",
    nationality: "Italy",
    overallRating: 84,
    marketValue: "€65M",
    goals: 8,
    assists: 15,
    image: "/placeholder.svg",
    strengths: ["Passing", "Vision", "Technique", "Work Rate"]
  },
  {
    id: 3,
    name: "Jamal Thompson",
    age: 20,
    position: "LW",
    club: "Borussia Dortmund",
    league: "Bundesliga",
    nationality: "England",
    overallRating: 82,
    marketValue: "€45M",
    goals: 15,
    assists: 18,
    image: "/placeholder.svg",
    strengths: ["Pace", "Crossing", "Dribbling", "Potential"]
  },
  {
    id: 4,
    name: "Pablo Hernández",
    age: 29,
    position: "CB",
    club: "Real Madrid",
    league: "La Liga",
    nationality: "Spain",
    overallRating: 89,
    marketValue: "€70M",
    goals: 4,
    assists: 2,
    image: "/placeholder.svg",
    strengths: ["Defending", "Aerial", "Leadership", "Experience"]
  },
  {
    id: 5,
    name: "Antoine Dubois",
    age: 26,
    position: "CAM",
    club: "Paris Saint-Germain",
    league: "Ligue 1",
    nationality: "France",
    overallRating: 86,
    marketValue: "€75M",
    goals: 18,
    assists: 22,
    image: "/placeholder.svg",
    strengths: ["Creativity", "Free Kicks", "Passing", "Shot Power"]
  },
  {
    id: 6,
    name: "Viktor Petrov",
    age: 24,
    position: "GK",
    club: "Bayern Munich",
    league: "Bundesliga",
    nationality: "Germany",
    overallRating: 85,
    marketValue: "€40M",
    goals: 0,
    assists: 1,
    image: "/placeholder.svg",
    strengths: ["Shot Stopping", "Distribution", "Reflexes", "Command"]
  },
  {
    id: 7,
    name: "Diego Santos",
    age: 23,
    position: "RB",
    club: "Barcelona",
    league: "La Liga",
    nationality: "Portugal",
    overallRating: 83,
    marketValue: "€50M",
    goals: 6,
    assists: 11,
    image: "/placeholder.svg",
    strengths: ["Pace", "Crossing", "Stamina", "Overlapping"]
  },
  {
    id: 8,
    name: "Luka Modric Jr",
    age: 21,
    position: "CDM",
    club: "Chelsea",
    league: "Premier League",
    nationality: "Croatia",
    overallRating: 81,
    marketValue: "€35M",
    goals: 3,
    assists: 9,
    image: "/placeholder.svg",
    strengths: ["Interceptions", "Passing", "Positioning", "Potential"]
  },
  {
    id: 9,
    name: "Kai Nakamura",
    age: 19,
    position: "RW",
    club: "Ajax",
    league: "Eredivisie",
    nationality: "Japan",
    overallRating: 78,
    marketValue: "€25M",
    goals: 12,
    assists: 8,
    image: "/placeholder.svg",
    strengths: ["Pace", "Dribbling", "Potential", "Work Rate"]
  },
  {
    id: 10,
    name: "Samuel Okafor",
    age: 27,
    position: "ST",
    club: "Liverpool",
    league: "Premier League",
    nationality: "Nigeria",
    overallRating: 88,
    marketValue: "€90M",
    goals: 32,
    assists: 8,
    image: "/placeholder.svg",
    strengths: ["Finishing", "Strength", "Aerial", "Clinical"]
  },
  {
    id: 11,
    name: "Emil Andersson",
    age: 26,
    position: "LB",
    club: "Atletico Madrid",
    league: "La Liga",
    nationality: "Sweden",
    overallRating: 84,
    marketValue: "€55M",
    goals: 4,
    assists: 13,
    image: "/placeholder.svg",
    strengths: ["Crossing", "Stamina", "Defending", "Set Pieces"]
  },
  {
    id: 12,
    name: "Gabriel Costa",
    age: 28,
    position: "CB",
    club: "Juventus",
    league: "Serie A",
    nationality: "Uruguay",
    overallRating: 87,
    marketValue: "€60M",
    goals: 5,
    assists: 1,
    image: "/placeholder.svg",
    strengths: ["Defending", "Aerial", "Leadership", "Tackling"]
  }
];
