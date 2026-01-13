import { TeamMember } from "../types/TeamMember";

export function parseTeamMembers(formData: FormData): TeamMember[] {
  const membersMap: Record<number, Partial<TeamMember>> = {};

  formData.forEach((value, key) => {
    const match = key.match(/^member_(\d+)_(fullName|email|role)$/);
    if (!match) return;

    const index = Number(match[1]);
    const field = match[2] as keyof TeamMember;

    if (!membersMap[index]) {
      membersMap[index] = {};
    }

    membersMap[index][field] = String(value);
  });

  return Object.values(membersMap)
    .filter(
      (m): m is TeamMember =>
        Boolean(m.fullName) && Boolean(m.email)
    )
    .map((m) => ({
      fullName: m.fullName!,
      email: m.email!,
      role: m.role,
    }));
}
