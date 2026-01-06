import { CompetitionFormData } from "../types/CompetitionFormData";

export function validateCompetition(
  data: CompetitionFormData
): string | null {

  if (!data.fullName.trim()) {
    return "Full name is required.";
  }

  if (!data.gender) {
    return "Gender is required.";
  }

  if (!data.phone.trim()) {
    return "Phone number is required.";
  }

  if (!data.email.trim()) {
    return "Email address is required.";
  }

  if (!data.city.trim()) {
    return "City of residence is required.";
  }

  if (!data.competitions || data.competitions.length === 0) {
    return "Please select at least one competition.";
  }

  // إذا فيه بطولة تحتاج فريق
  if (data.teamName !== undefined) {
    if (!data.teamName.trim()) {
      return "Team name is required for team competitions.";
    }

    if (!data.isLeader) {
      return "Please specify whether you are the team leader.";
    }
  }

  return null;
}
