export type Track = {
  id: string;
  icon: string;
  name: string;

  requiresTeam?: boolean;

  allowedGender?: "male" | "female" | "both";
};
