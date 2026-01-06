import { Track } from "../types/Track";

export const COMPETITIONS: Track[] = [
  {
    id: "c1",
    icon: "🏆",
    name: "Main Competition",
    requiresTeam: false,
    allowedGender: "both", 
  },
  {
    id: "c2",
    icon: "💡",
    name: "Idea Pitch",
    requiresTeam: false,
    allowedGender: "both",
  },
  {
    id: "c3",
    icon: "🎨",
    name: "Design Challenge",
    requiresTeam: true, 
    allowedGender: "female", 
  },
  {
    id: "c4",
    icon: "🧩",
    name: "Problem Solving",
    requiresTeam: true,
    allowedGender: "male", 
  },
];

