import { TeamMember } from "./TeamMember";

export type CompetitionFormData = {
  fullName: string;
  gender: "male" | "female";
  phone: string;
  email: string;
  city: string;
  discord: string;

  competitions: string[];

  teamName?: string;
  isLeader?: "yes" | "no";

};
