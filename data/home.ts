export interface Tournament {
  id: string;
  title: string;
  game: string;
  mode: string;
  prizePool: number;
  entryFee: number;
  slots: string;
  teamSize: number;
  accentColor: string;
  status: "Registration Open" | "Live" | "Completed" | "Upcoming";
  organizer: string;
}

export interface Game {
  id: string;
  name: string;
  accentColor: string;
  gradientClass: string;
  imageKey?: string;
}

export interface Battle {
  id: string;
  title: string;
  organizerFullName: string;
  logoUrl: string;
  description: string;
}

export interface Highlight {
  id: string;
  title: string;
  imageKey: "bgmi" | "cod";
}

export const featuredTournaments: Tournament[] = [
  {
    id: "t1",
    title: "Crown Conquest",
    game: "BGMI",
    mode: "Solo",
    prizePool: 1000,
    entryFee: 0,
    slots: "670/800",
    teamSize: 1,
    accentColor: "#FF6B00",
    status: "Registration Open",
    organizer: "GS",
  },
  {
    id: "t2",
    title: "Crown Conquest",
    game: "BGMI",
    mode: "Solo",
    prizePool: 1000,
    entryFee: 0,
    slots: "48/64",
    teamSize: 1,
    accentColor: "#FF6B00",
    status: "Registration Open",
    organizer: "GS",
  },
  {
    id: "t3",
    title: "Valorant Open",
    game: "VALORANT",
    mode: "5v5",
    prizePool: 5000,
    entryFee: 50,
    slots: "10/16",
    teamSize: 5,
    accentColor: "#FF4655",
    status: "Upcoming",
    organizer: "VLT",
  },
];

export const games: Game[] = [
  { id: "g1", name: "BGMI",       accentColor: "#FF6B00", gradientClass: "game-gradient-bgmi",      imageKey: "bgmi" },
  { id: "g2", name: "FREE FIRE",  accentColor: "#FFD700", gradientClass: "game-gradient-freefire",  imageKey: "freefire" },
  { id: "g3", name: "COD MOBILE", accentColor: "#C8A96E", gradientClass: "game-gradient-codmobile", imageKey: "cod" },
  { id: "g4", name: "BGMI",       accentColor: "#FF6B00", gradientClass: "game-gradient-bgmi",      imageKey: "bgmi" },
  { id: "g5", name: "FREE FIRE",  accentColor: "#FFD700", gradientClass: "game-gradient-freefire",  imageKey: "freefire" },
  { id: "g6", name: "COD MOBILE", accentColor: "#C8A96E", gradientClass: "game-gradient-codmobile", imageKey: "cod" },
];

export const battles: Battle[] = [
  {
    id: "b1",
    title: "GS Daily Scrims",
    organizerFullName: "By GS Esports",
    logoUrl: "/daily_scrims/GS.png",
    description: "Play GS daily scrims and sharpen your skills for the bigger events.",
  },
  {
    id: "b2",
    title: "TMR Daily Scrims",
    organizerFullName: "By TMR Esports",
    logoUrl: "/daily_scrims/TMR.png",
    description: "Play TMR daily scrims and sharpen your skills for the bigger events.",
  },
];

export const highlights: Highlight[] = [
  { id: "h1", title: "Call of Duty",      imageKey: "cod"  },
  { id: "h2", title: "BGMI Tournaments",  imageKey: "bgmi" },
  { id: "h3", title: "Call of Duty",      imageKey: "cod"  },
  { id: "h4", title: "BGMI Tournaments",  imageKey: "bgmi" },
  { id: "h5", title: "Call of Duty",      imageKey: "cod"  },
  { id: "h6", title: "BGMI Tournaments",  imageKey: "bgmi" },
];

export const userStats = {
  posts: 341,
  followers: "3.4k",
  liked: "1.8k",
};
